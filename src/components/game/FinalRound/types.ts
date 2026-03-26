import type { GameAction, GameState } from "@/types/game";
import type { useTranslation } from "react-i18next";

export interface FinalRoundProps {
  state: GameState;
  dispatch: (a: GameAction) => void;
}

export type TranslationFn = ReturnType<typeof useTranslation>["t"];
export type FinalState = NonNullable<GameState["finalRoundState"]>;

export interface FinalRevealPlayerRowProps {
  playerIndex: number;
  playerName: string;
  playerAnswer: string;
  answerEn: string;
  answerRu: string;
  bet: number;
  t: TranslationFn;
}

export interface FinalRevealPhaseProps {
  fr: FinalState;
  players: GameState["players"];
  dispatch: (a: GameAction) => void;
  t: TranslationFn;
}

export interface FinalTopicPhaseProps {
  topic: string;
  eligiblePlayerNames: string;
  dispatch: (a: GameAction) => void;
  t: TranslationFn;
}

export interface FinalBetsPhaseProps {
  fr: FinalState;
  currentPlayerIdx: number;
  currentPlayer: GameState["players"][number];
  betInput: number;
  setBetInput: (value: number) => void;
  dispatch: (a: GameAction) => void;
  resetBetInput: () => void;
  t: TranslationFn;
}

export interface FinalQuestionPhaseProps {
  fr: FinalState;
  currentPlayerIdx: number;
  currentPlayer: GameState["players"][number];
  hasAnswered: boolean;
  topic: string;
  qText: string;
  qAns: string;
  answer: string;
  setAnswer: (value: string) => void;
  handleSubmitAnswer: () => void;
  handleTimerExpired: () => void;
  handleTranscript: (transcript: string) => void;
  state: GameState;
  dispatch: (a: GameAction) => void;
  t: TranslationFn;
}

export interface FinalPhaseContentProps {
  state: GameState;
  fr: FinalState;
  currentPlayerIdx: number;
  currentPlayer: GameState["players"][number] | null;
  hasAnswered: boolean;
  fTopic: string;
  qText: string;
  qAns: string;
  answer: string;
  setAnswer: (value: string) => void;
  handleSubmitAnswer: () => void;
  handleTimerExpired: () => void;
  handleTranscript: (transcript: string) => void;
  betInput: number;
  setBetInput: (value: number) => void;
  dispatch: (a: GameAction) => void;
  eligiblePlayerNames: string;
  t: TranslationFn;
}
