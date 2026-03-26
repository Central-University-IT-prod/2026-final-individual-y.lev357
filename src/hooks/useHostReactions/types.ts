export interface ActiveTimerInfo {
  signature: string;
  triggerAtMs: number;
}

export interface FeedbackStateSlice {
  subPhase?: string;
  wasCorrect?: boolean | null;
  lastAnswer?: string | null;
}
