"use client";

import { useState } from "react";
import ActivateVoiceRecognition from "./global/ActivateVoiceRecognition";
import RowTracker from "./global/RowTracker";
import { Row, VoiceRecognitionAction } from "./types";

export default function Home() {
  // Id is the same value as key
  const [rows, setRows] = useState<Record<string, Row>>({
    "1": {
      id: "1",
      name: "1",
      status: "complete",
    },
    "2": {
      id: "2",
      name: "2",
      status: "not-started",
    },
    "3": {
      id: "3",
      name: "3",
      status: "not-started",
    },
    "4": {
      id: "4",
      name: "4",
      status: "not-started",
    },
  });

  function handleAction(action: VoiceRecognitionAction) {
    const rowValues = Object.values(rows);

    const newRows = { ...rows };

    if (action === "complete") {
      // Find last incomplete row
      const rowToComplete = rowValues.find(
        (value) => value.status === "not-started",
      );

      const nextRowKey = rowToComplete?.id;

      if (!nextRowKey) {
        console.error("No row to complete found!");
        return;
      }

      newRows[nextRowKey].status = "complete";
    }

    if (action === "delete") {
      // Find last complete row
      const rowToUndo = rowValues.findLast(
        (value) => value.status === "complete",
      );

      const nextRowKey = rowToUndo?.id;

      if (!nextRowKey) {
        console.error("No row to delete found!");
        return;
      }

      newRows[nextRowKey].status = "not-started";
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
