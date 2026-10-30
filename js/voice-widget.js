// Floating voice assistant (Vapi). Stays hidden until both values below are filled in.
// Use the Vapi PUBLIC key only, never the private key, and restrict it to this site's
// domain in the Vapi dashboard so nobody else can run calls on your account.
const VAPI_PUBLIC_KEY = "24968bd6-585a-4756-bb23-7f6c5cb01020";
const VAPI_ASSISTANT_ID = "5294b96e-59d6-4385-a8c5-5df4b5ff3f8c";
const VAPI_SDK = "https://esm.sh/@vapi-ai/web@3.0.1";

const widget = document.getElementById("voiceWidget");
const label = document.getElementById("voiceLabel");
const status = document.getElementById("voiceStatus");

const LABELS = {
  idle: "Ask AI about my work",
  connecting: "Cancel",
  live: "End voice chat",
};
let state = "idle";
let vapi = null;

function setState(next, message = "") {
  state = next;
  widget.dataset.state = next;
  delete widget.dataset.speaking;
  label.textContent = LABELS[next];
  status.textContent = message;
}

// Errors that arrive after the visitor cancelled or hung up are ignored.
function fail(err) {
  if (state === "idle") return;
  console.error("Voice chat error:", err);
  setState("idle", "> voice chat failed. check your mic and try again.");
}

function setSpeaking(speaking) {
  if (state !== "live") return;
  if (speaking) widget.dataset.speaking = "";
  else delete widget.dataset.speaking;
  status.textContent = speaking ? "AI is speaking..." : "Listening...";
}

// The SDK is large, so it only loads the first time someone starts a call.
async function getVapi() {
  if (vapi) return vapi;
  const { default: Vapi } = await import(VAPI_SDK);
  vapi = new Vapi(VAPI_PUBLIC_KEY);
  vapi.on("call-start", () => setState("live", "Listening..."));
  // Skip when already idle so a message from fail() stays on screen.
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
  // The SDK waits on the browser's microphone prompt before it connects.
  setState("connecting", "> allow microphone access to start.");
  try {
    const call = await (await getVapi()).start(VAPI_ASSISTANT_ID);
    if (!call && state === "connecting") fail("no call returned");
  } catch (err) {
    fail(err);
  }
}

if (VAPI_PUBLIC_KEY && VAPI_ASSISTANT_ID) {
  widget.hidden = false;
  document.getElementById("voiceBtn").addEventListener("click", toggleCall);
  window.addEventListener("pagehide", () => vapi?.stop());
}
