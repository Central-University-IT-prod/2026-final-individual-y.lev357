import type { GameAction, GameState } from "@/types/game";
import type { useTranslation } from "react-i18next";

export interface CatInBagViewProps {
  state: GameState;
  dispatch: (a: GameAction) => void;
}

export type TranslationFn = ReturnType<typeof useTranslation>["t"];
export type CatState = NonNullable<GameState["catInBagState"]>;

export interface CatSelectPlayerPhaseProps {
  cs: CatState;
  players: GameState["players"];
  dispatch: (a: GameAction) => void;
  t: TranslationFn;
}

export interface CatFeedbackPhaseProps {
  cs: CatState;
  answerLabel: string;
  dispatch: (a: GameAction) => void;
  t: TranslationFn;
}

export interface CatShowTopicPhaseProps {
  cs: CatState;
  players: GameState["players"];
  topic: string;
  dispatch: (a: GameAction) => void;
  t: TranslationFn;
}

export interface CatPlaceBetPhaseProps {
  cs: CatState;
  players: GameState["players"];
  minBet: number;
  maxBet: number;
  dispatch: (a: GameAction) => void;
  t: TranslationFn;
}

export interface CatAnsweringPhaseProps {
  cs: CatState;
  state: GameState;
  topic: string;
  qText: string;
  qAns: string;
  answer: string;
  setAnswer: (value: string) => void;
  handleSubmit: () => void;
  handleTranscript: (transcript: string) => void;
  t: TranslationFn;
}

export interface CatPhaseContentProps {
  cs: CatState;
  state: GameState;
  topic: string;
  qText: string;
  qAns: string;
  answer: string;
  setAnswer: (value: string) => void;
  minBet: number;
  maxBet: number;
  answerLabel: string;
  dispatch: (a: GameAction) => void;
  handleSubmit: () => void;
  handleTranscript: (transcript: string) => void;
  t: TranslationFn;
}
