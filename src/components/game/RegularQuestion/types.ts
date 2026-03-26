import type { GameAction, GameState } from "@/types/game";
import type { useTranslation } from "react-i18next";

export interface RegularQuestionProps {
  state: GameState;
  dispatch: (a: GameAction) => void;
}

export type TFunction = ReturnType<typeof useTranslation>["t"];
export type QuestionState = NonNullable<GameState["questionState"]>;

export interface ReadingPhaseProps {
  state: GameState;
  qs: QuestionState;
  t: TFunction;
}

export interface AnsweringPhaseProps {
  state: GameState;
  qs: QuestionState;
  t: TFunction;
  answer: string;
  setAnswer: (value: string) => void;
  handleSubmit: () => void;
  handleTranscript: (transcript: string) => void;
}

export interface FeedbackPhaseProps {
  qs: QuestionState;
  t: TFunction;
  value: number;
  answerLabel: string;
  onContinue: () => void;
}
