// Voice assistant (Vapi), started from the "Talk to my AI assistant" button in the hero.
// Use the Vapi PUBLIC key only, never the private key, and restrict it to this site's
// domain in the Vapi dashboard so nobody else can run calls on your account.
// Both keys only work for this assistant, with transient assistants turned off.
// The site key only works from saritaryder.space (with or without www).
// The local key only works from http://localhost:3000, http://localhost:5500
// and http://127.0.0.1:5500, for testing on this computer.
const SITE_KEY = "afff0aa5-9fb6-45d0-a0a7-b8ba4a34c341";
const LOCAL_KEY = "1cb87c90-fff0-422d-88a1-62baf2bf9225";
const isLocal = ["localhost", "127.0.0.1"].includes(location.hostname);
const VAPI_PUBLIC_KEY = isLocal ? LOCAL_KEY : SITE_KEY;
const VAPI_ASSISTANT_ID = "5294b96e-59d6-4385-a8c5-5df4b5ff3f8c";
const VAPI_SDK = "https://esm.sh/@vapi-ai/web@3.0.1";

// Anti-spam limits, checked in this browser. They stop casual spam (repeat clicks,
// long idle calls). The hard limits (max call length, usage cap, allowed domains,
// topic rules in the system prompt) must also be set on the assistant in the Vapi
// dashboard, because anyone can edit or bypass code that runs in the browser.
const MAX_CALL_SECONDS = 180; // hang up after 3 minutes
const COOLDOWN_SECONDS = 60; // wait between calls
const DAILY_CALL_LIMIT = 3; // calls per browser in 24 hours
const LOG_KEY = "voiceCallStarts";
const END_KEY = "voiceCallLastEnd";
const DAY_MS = 24 * 60 * 60 * 1000;

const button = document.getElementById("voiceBtn");
const label = document.getElementById("voiceLabel");
const status = document.getElementById("voiceStatus");

const LABELS = {
  idle: "Talk to my AI assistant",
  connecting: "Cancel",
  live: "End call",
};
let state = "idle";
let vapi = null;
let callTimer = null;

// localStorage can throw in private browsing, so failures fall back to no record.
function readStarts() {
  try {
    const starts = JSON.parse(localStorage.getItem(LOG_KEY)) || [];
    return starts.filter((time) => Date.now() - time < DAY_MS);
  } catch {
    return [];
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage blocked: limits only apply for this page visit.
  }
}

// Returns a message when the visitor must wait, or "" when a call is allowed.
function limitMessage() {
  if (readStarts().length >= DAILY_CALL_LIMIT) {
    return "Daily call limit reached. Use the Email me button below to reach me.";
  }
  let lastEnd = 0;
  try {
    lastEnd = Number(localStorage.getItem(END_KEY)) || 0;
  } catch {
    lastEnd = 0;
  }
  const waitSeconds = Math.ceil(COOLDOWN_SECONDS - (Date.now() - lastEnd) / 1000);
  if (waitSeconds > 0) {
    return `Please wait ${waitSeconds} seconds before starting another call.`;
  }
  return "";
}

function setState(next, message = "") {
  if (next === "idle" && state !== "idle") {
    save(END_KEY, Date.now());
    clearTimeout(callTimer);
    callTimer = null;
  }
  state = next;
  button.dataset.state = next;
  delete button.dataset.speaking;
  label.textContent = LABELS[next];
  status.textContent = message;
}

// Errors that arrive after the visitor cancelled or hung up are ignored.
function fail(err) {
  if (state === "idle") return;
  console.error("Voice chat error:", err);
  vapi?.stop();
  setState("idle", "Voice chat failed. Check your microphone and try again.");
}

function setSpeaking(speaking) {
  if (state !== "live") return;
  if (speaking) button.dataset.speaking = "";
  else delete button.dataset.speaking;
  status.textContent = speaking ? "Assistant is speaking…" : "Listening…";
}

function startCallTimer() {
  clearTimeout(callTimer);
  callTimer = setTimeout(() => {
    if (state === "idle") return;
    vapi?.stop();
    setState("idle", "Time limit reached (3 minutes). Email me if you'd like to keep talking.");
  }, MAX_CALL_SECONDS * 1000);
}

// The SDK is large, so it only loads the first time someone starts a call.
async function getVapi() {
  if (vapi) return vapi;
  const { default: Vapi } = await import(VAPI_SDK);
  vapi = new Vapi(VAPI_PUBLIC_KEY);
  vapi.on("call-start", () => {
    // A call that connects after the visitor pressed Cancel is hung up at once.
    if (state !== "connecting") {
      vapi.stop();
      return;
    }
    setState("live", "Listening…");
    startCallTimer();
  });
  // Skip when already idle so a message from fail() or the timer stays on screen.
  vapi.on("call-end", () => {
    if (state !== "idle") setState("idle");
  });
  vapi.on("speech-start", () => setSpeaking(true));
  vapi.on("speech-end", () => setSpeaking(false));
  vapi.on("error", fail);
  return vapi;
}

async function toggleCall() {
  if (state !== "idle") {
    setState("idle");
    vapi?.stop();
    return;
  }
  const blocked = limitMessage();
  if (blocked) {
    status.textContent = blocked;
    return;
  }
  // Count the attempt now, so cancelling before connect still uses up a call.
  save(LOG_KEY, [...readStarts(), Date.now()]);
  // The SDK waits on the browser's microphone prompt before it connects.
  setState("connecting", "Allow microphone access to start.");
  try {
    const call = await (await getVapi()).start(VAPI_ASSISTANT_ID);
    if (!call && state === "connecting") fail("no call returned");
  } catch (err) {
    fail(err);
  }
}

if (VAPI_PUBLIC_KEY && VAPI_ASSISTANT_ID) {
  button.addEventListener("click", toggleCall);
  window.addEventListener("pagehide", () => vapi?.stop());
} else {
  button.disabled = true;
  status.textContent = "Voice assistant is not set up yet.";
}
