export interface MatchRecord {
  id: string;
  date: string;
  players: { name: string; score: number }[];
  winner: string;
}

export type HostReactionEvent =
  | "gameStart"
  | "correctAnswer"
  | "incorrectAnswer"
  | "longPause"
  | "auction"
  | "catInBag"
  | "roundTransition"
  | "finalRound";

export interface HostReactionPayload {
  event: HostReactionEvent;
  text: string;
  timestamp: number;
}

export interface PlayerMemeStats {
  correctAnswers: number;
  incorrectAnswers: number;
  riskyBets: number;
  successfulRisks: number;
  underdogCorrects: number;
  biggestBet: number;
}
