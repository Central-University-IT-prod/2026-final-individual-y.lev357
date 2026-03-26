import type { DriveStep } from "driver.js";
import type { GameState } from "@/types/game";

export type OnboardingStage = "setup" | "board" | "question" | "answering";

export interface InGameOnboardingProps {
  state: GameState;
}

export interface OnboardingState {
  done: boolean;
  seen: OnboardingStage[];
}

export type StageStepsMap = Record<OnboardingStage, DriveStep[]>;
