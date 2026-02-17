"use client";

import { useState } from "react";
import ActivateVoiceRecognition from "./global/ActivateVoiceRecognition";
import RowTracker from "./global/RowTracker";
import { Row, VoiceRecognitionAction } from "./types";

export default function Home() {
  const [rows, setRows] = useState<Record<string, Row>>({
    "1": {
      name: "1",
      status: "complete",
    },
    "2": {
      name: "2",
      status: "not-started",
    },
  });

  function handleAction(action: VoiceRecognitionAction) {
    const rowKeys = Object.keys(rows);

    const lastRowKey = rowKeys[rowKeys.length - 1];

    const newRows = { ...rows };

    if (action === "complete") {
      newRows[lastRowKey].status = "complete";
    }

    if (action === "undo") {
      newRows[lastRowKey].status = "not-started";
    }

    setRows(newRows);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="">
        <h1 className="text-2xl font-bold uppercase mb-2">
          Hands-free Knitting Row Tracker
        </h1>
        <div className="min-h-125">
          <ActivateVoiceRecognition onAction={handleAction} />
          <RowTracker rows={rows} />
        </div>
      </main>
    </div>
  );
}
