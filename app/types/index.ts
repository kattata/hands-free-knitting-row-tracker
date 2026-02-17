export interface Row {
  name: string;
  status: "complete" | "not-started";
  id: string;
}

export type VoiceRecognitionAction = "complete" | "delete";
