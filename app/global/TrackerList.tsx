import { HIGHLIGHTED_ROW_INDEX } from "../constants";
import { Row } from "../types";

interface Props {
  rows: Row[];
}

export function TrackerList({ rows }: Props) {
  return (
    <div className="mt-10">
      <div className="text-lg mb-2 font-bold">Completed rows</div>
      {rows.map((row, index) => (
        <div
          key={row.name}
          className={index === HIGHLIGHTED_ROW_INDEX - 1 ? "font-bold" : ""}
        >
          Row {row.name} - Round {row.roundNumber} -{" "}
          {row.status === "complete" ? "✅" : ""}
        </div>
      ))}
    </div>
  );
}
