export interface Row {
  name: string;
  status: "complete" | "not-started";
}

export type VoiceRecognitionAction = "complete" | "undo";
