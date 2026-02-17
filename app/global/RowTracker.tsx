"use client";

import { useEffect, useState } from "react";
import { Row } from "../types";

interface Props {
  rows: Record<string, Row>;
}

export default function RowTracker({ rows }: Props) {
  const [rowArray, setRowArray] = useState<Row[]>();

  useEffect(() => {
    setRowArray(Object.values(rows));
  }, [rows]);

  return (
    <div className="mt-20">
      <table className="[&_th]:p-2 [&_th]:border [&_th]:border-gray-700 [&_td]:p-2 [&_td]:border [&_td]:border-gray-700">
        <thead>
          <tr>
            <th>Row name</th>
            <th>1</th>
          </tr>
        </thead>
        <tbody>
          {rowArray?.length &&
            rowArray.map((row) => (
              <tr key={row.name}>
                <td>{row.name}</td>
                <td>{row.status === "complete" && "✅"}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
