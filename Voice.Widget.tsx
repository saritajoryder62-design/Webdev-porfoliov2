"use client";

// React / Next.js version of the voice widget, for a React project only.
// The portfolio site does not use this file: it runs js/voice-widget.js instead.
import { useCallback, useEffect, useRef, useState } from "react";
import Vapi from "@vapi-ai/web";

// Set these in .env.local (and in Vercel's environment variables). The NEXT_PUBLIC_
// prefix exposes them to the browser, so use the Vapi PUBLIC key, never the private key.
const PUBLIC_KEY = process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY ?? "";
const ASSISTANT_ID = process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID ?? "";
const FAILED = "Voice chat failed. Check your mic and try again.";

type CallState = "idle" | "connecting" | "live";

export default function VoiceWidget() {
  const vapiRef = useRef<Vapi | null>(null);
  // Mirrors callState so event handlers always read the current value.
  const stateRef = useRef<CallState>("idle");
  const [callState, setCallState] = useState<CallState>("idle");
  const [speaking, setSpeaking] = useState(false);
  const [error, setError] = useState("");

  const setCall = useCallback((next: CallState, message = "") => {
    stateRef.current = next;
    setCallState(next);
    setError(message);
    if (next !== "live") setSpeaking(false);
  }, []);

  useEffect(() => {
    if (!PUBLIC_KEY) return;
    // Created here, not at the top of the file, so server rendering never touches it.
    const vapi = new Vapi(PUBLIC_KEY);
    vapiRef.current = vapi;

    const onStart = () => setCall("live");
    // Skip when already idle so an error message stays on screen.
    const onEnd = () => {
      if (stateRef.current !== "idle") setCall("idle");
    };
    const onSpeechStart = () => setSpeaking(true);
    const onSpeechEnd = () => setSpeaking(false);
    // Errors that arrive after the visitor cancelled or hung up are ignored.
    const onError = (err: unknown) => {
      if (stateRef.current === "idle") return;
      console.error("Voice chat error:", err);
      setCall("idle", FAILED);
    };

    vapi.on("call-start", onStart);
    vapi.on("call-end", onEnd);
    vapi.on("speech-start", onSpeechStart);
    vapi.on("speech-end", onSpeechEnd);
    vapi.on("error", onError);

    // Remove the listeners too, or React's strict mode registers them twice.
    return () => {
      vapi.removeListener("call-start", onStart);
      vapi.removeListener("call-end", onEnd);
      vapi.removeListener("speech-start", onSpeechStart);
      vapi.removeListener("speech-end", onSpeechEnd);
      vapi.removeListener("error", onError);
      vapi.stop();
      vapiRef.current = null;
    };
  }, [setCall]);

  const toggleCall = async () => {
    const vapi = vapiRef.current;
    if (!vapi) return;

    // While connecting, the button cancels the browser's microphone prompt.
    if (stateRef.current !== "idle") {
      setCall("idle");
      vapi.stop();
      return;
    }

    setCall("connecting");
    try {
      const call = await vapi.start(ASSISTANT_ID);
      if (!call && stateRef.current === "connecting") setCall("idle", FAILED);
    } catch (err) {
      if (stateRef.current === "idle") return;
      console.error("Failed to start voice call:", err);
      setCall("idle", FAILED);
    }
  };

  if (!PUBLIC_KEY || !ASSISTANT_ID) return null;

  const status =
    callState === "live"
      ? speaking
        ? "AI is speaking..."
        : "Listening..."
      : callState === "connecting"
        ? "Allow microphone access to start."
        : error;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <p
        role="status"
        className={`${status ? "flex" : "hidden"} items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-4 py-2 text-sm text-slate-200 shadow-xl`}
      >
        <span
          className={`h-2.5 w-2.5 rounded-full ${
            error
              ? "bg-rose-500"
              : speaking
                ? "bg-emerald-400 motion-safe:animate-ping"
                : "bg-emerald-500"
          }`}
        />
        {status}
      </p>

      <button
        type="button"
        onClick={toggleCall}
        className={`flex items-center gap-2 rounded-full px-5 py-3 font-medium text-white shadow-lg transition-all duration-300 ${
          callState === "idle"
            ? "bg-indigo-600 shadow-indigo-900/30 hover:bg-indigo-500"
            : "bg-rose-600 shadow-rose-900/30 hover:bg-rose-500"
        }`}
      >
        <svg
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
          />
        </svg>
        {callState === "connecting"
          ? "Cancel"
          : callState === "live"
            ? "End voice chat"
            : "Ask AI about my work"}
      </button>
    </div>
  );
}
