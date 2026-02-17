"use client";

import { useState } from "react";
import ActivateVoiceRecognition from "./global/ActivateVoiceRecognition";
import { Row, VoiceRecognitionAction } from "./types";
import { TrackerList } from "./global/TrackerList";
import { HIGHLIGHTED_ROW_INDEX } from "./constants";

export default function Home() {
  const [rows, setRows] = useState<Row[]>([
    {
      name: "1",
      status: "complete",
      roundNumber: 1,
    },
    {
      name: "2",
      status: "complete",
      roundNumber: 1,
    },
    {
      name: "3",
      status: "complete",
      roundNumber: 1,
    },
    {
      name: "4",
      status: "complete",
      roundNumber: 1,
    },
  ]);

  function handleAction(action: VoiceRecognitionAction) {
    if (action === "complete") {
      const roundNumber = Math.ceil((rows.length + 1) / HIGHLIGHTED_ROW_INDEX);

      setRows([
        ...rows,
        {
          name: String(rows.length + 1),
          status: "complete",
          roundNumber,
        },
      ]);
    }

    if (action === "delete") {
      const newRows = [...rows].slice(0, -1);

      setRows(newRows);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="">
        <h1 className="text-2xl font-bold uppercase mb-2">
          Hands-free Knitting Row Tracker
        </h1>
        <div className="min-h-125">
          <ActivateVoiceRecognition onAction={handleAction} />
          <TrackerList rows={rows} />
        </div>
      </main>
    </div>
  );
}
