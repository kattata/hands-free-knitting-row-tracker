"use client";

import { useState } from "react";
import { VoiceRecognitionAction } from "../types";

interface Props {
  onAction: (action: VoiceRecognitionAction) => void;
}

export default function ActivateVoiceRecognition({ onAction }: Props) {
  const [isListening, setIsListening] = useState(false);
  const [result, setResult] = useState("");

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  const recognition = new SpeechRecognition();

  recognition.continuous = false;
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  function handleStart() {
    recognition.start();
    setIsListening(true);
  }

  function handleStop() {
    recognition.stop();
    setIsListening(false);
  }

  recognition.onresult = (event) => {
    if (event.results[0][0].confidence > 0.8) {
      const transcript = event.results[0][0].transcript;
      setResult(transcript);

      if (transcript.includes("complete")) {
        onAction("complete");
      }

      if (transcript.includes("delete")) {
        onAction("delete");
      }
    } else {
      setResult("Not sure what you said... Please repeat.");
    }
  };

  recognition.onspeechend = () => {
    setIsListening(false);
  };

  return (
    <div className="">
      <div>Say &quot;Complete&quot; to mark a complete row</div>

      <div className="flex gap-2 items-center">
        <button
          className="bg-amber-100 rounded-2xl text-black px-3 py-2 mt-4 cursor-pointer"
          onClick={handleStart}
        >
          Start listening
        </button>
        <button
          className="border border-white rounded-2xl px-3 py-2 mt-4 cursor-pointer"
          onClick={handleStop}
        >
          Stop
        </button>
        {isListening && <div className="mt-5">Listening...</div>}
      </div>

      {result.length > 0 && <div className="mt-5">You said: {result}</div>}
    </div>
  );
}
