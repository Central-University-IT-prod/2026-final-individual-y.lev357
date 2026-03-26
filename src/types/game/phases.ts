import type { Question } from "./question";

export type GamePhase =
  | "setup"
  | "board"
  | "question"
  | "catInBag"
  | "auction"
  | "roundSummary"
  | "finalTopic"
  | "finalBets"
  | "finalQuestion"
  | "finalReveal"
  | "gameOver";

export type QuestionSubPhase = "reading" | "answering" | "feedback";

export interface QuestionState {
  row: number;
  col: number;
  subPhase: QuestionSubPhase;
  buzzedPlayer: number | null;
  attemptsUsed: number[];
  timerEndTime: number | null;
  lastAnswer: string | null;
  matchedAnswer?: string | null;
  wasCorrect: boolean | null;
  isExact: boolean | null;
  originalSelector: number;
}

export interface CatInBagState {
  row: number;
  col: number;
  subPhase:
    | "selectPlayer"
    | "showTopic"
    | "placeBet"
    | "answering"
    | "feedback";
  selectedPlayer: number | null;
  bet: number | null;
  openerPlayer: number;
  timerEndTime: number | null;
  lastAnswer: string | null;
  matchedAnswer?: string | null;
  wasCorrect: boolean | null;
  isExact: boolean | null;
}

export interface AuctionState {
  row: number;
  col: number;
  subPhase: "bidding" | "answering" | "feedback";
  currentBidder: number;
  highestBid: number;
  highestBidder: number;
  passedPlayers: number[];
  allInPlayers: number[];
  openerPlayer: number;
  timerEndTime: number | null;
  lastAnswer: string | null;
  matchedAnswer?: string | null;
  wasCorrect: boolean | null;
  isExact: boolean | null;
}

export interface FinalRoundState {
  topic: string;
  topicRu: string;
  question: Question;
  subPhase: "topic" | "betting" | "ready" | "answering" | "reveal";
  eligiblePlayers: number[];
  currentPlayerIdx: number;
  bets: Record<number, number>;
  answers: Record<number, string>;
  timerEndTime: number | null;
}
