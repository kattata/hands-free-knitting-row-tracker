export interface Row {
  name: string;
  status: "complete" | "not-started";
  roundNumber: number;
}

export type VoiceRecognitionAction = "complete" | "delete";
