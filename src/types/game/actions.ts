import type { BoardCell } from "./board";
import type {
  GamePhase,
  QuestionState,
  CatInBagState,
  AuctionState,
  FinalRoundState,
} from "./phases";
import type { Player } from "./player";
import type { PlayerMemeStats } from "./stats";

export interface GameState {
  phase: GamePhase;
  players: Player[];
  playerStats: PlayerMemeStats[];
  currentRound: 1 | 2;
  currentSelector: number;
  boards: BoardCell[][][];
  topics: string[][];
  topicsRu: string[][];
  questionState: QuestionState | null;
  catInBagState: CatInBagState | null;
  auctionState: AuctionState | null;
  finalRoundState: FinalRoundState | null;
  devMode: boolean;
  language: "en" | "ru";
}

export type GameAction =
  | { type: "START_GAME"; players: Player[] }
  | { type: "SELECT_CELL"; row: number; col: number }
  | { type: "BUZZ_IN"; playerIndex: number }
  | { type: "SUBMIT_ANSWER"; answer: string }
  | { type: "TIMER_EXPIRED" }
  | { type: "RETURN_TO_BOARD" }
  | { type: "CAT_SELECT_PLAYER"; playerIndex: number }
  | { type: "CAT_SHOW_TOPIC" }
  | { type: "CAT_PLACE_BET"; amount: number }
  | { type: "CAT_START_ANSWER" }
  | { type: "AUCTION_BID"; amount: number }
  | { type: "AUCTION_PASS" }
  | { type: "AUCTION_START_ANSWER" }
  | { type: "NEXT_ROUND" }
  | { type: "START_FINAL" }
  | { type: "FINAL_PLACE_BET"; amount: number }
  | { type: "FINAL_READY" }
  | { type: "FINAL_SUBMIT_ANSWER"; answer: string }
  | { type: "FINAL_NEXT_PLAYER" }
  | { type: "FINAL_REVEAL" }
  | { type: "TOGGLE_DEV_MODE" }
  | { type: "TOGGLE_LANGUAGE" }
  | { type: "DEV_JUMP_TO_ROUND"; targetRound: 1 | 2 | "final" }
  | { type: "SET_PLAYER_SCORE"; playerIndex: number; score: number }
  | { type: "NEW_GAME" };
