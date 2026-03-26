import type { GameAction, GameState } from "@/types/game";
import type { useTranslation } from "react-i18next";

export interface AuctionViewProps {
  state: GameState;
  dispatch: (a: GameAction) => void;
}

export type TranslationFn = ReturnType<typeof useTranslation>["t"];
export type AuctionState = NonNullable<GameState["auctionState"]>;

export interface AuctionBiddingPhaseProps {
  as2: AuctionState;
  players: GameState["players"];
  currentPlayer: GameState["players"][number];
  canBid: boolean;
  mustAllIn: boolean;
  playerScore: number;
  minBid: number;
  bidAmount: number;
  setBidAmount: (value: number) => void;
  dispatch: (a: GameAction) => void;
  t: TranslationFn;
}

export interface AuctionAnsweringPhaseProps {
  as2: AuctionState;
  state: GameState;
  qText: string;
  qAns: string;
  answer: string;
  setAnswer: (value: string) => void;
  handleSubmit: () => void;
  handleTranscript: (text: string) => void;
  t: TranslationFn;
}

export interface AuctionFeedbackPhaseProps {
  as2: AuctionState;
  answerLabel: string;
  dispatch: (a: GameAction) => void;
  t: TranslationFn;
}
