import type { BoardCell, GameState } from "@/types/game";
import { DEFAULT_CUSTOMIZATION } from "@/types/game";

const baseCell: BoardCell = {
  type: "regular",
  played: false,
  value: 100,
  question: {
    text: "Q",
    textRu: "В",
    answer: "A",
    answerRu: "А",
  },
};

export function createState(overrides: Partial<GameState> = {}): GameState {
  return {
    phase: "setup",
    players: [
      {
        name: "Alice",
        score: 0,
        key: "KeyA",
        keyDisplay: "A",
        customization: DEFAULT_CUSTOMIZATION,
      },
      {
        name: "Bob",
        score: 0,
        key: "KeyL",
        keyDisplay: "L",
        customization: DEFAULT_CUSTOMIZATION,
      },
    ],
    playerStats: [],
    currentRound: 1,
    currentSelector: 0,
    boards: [[[baseCell]], [[baseCell]]],
    topics: [["Topic"], ["Topic 2"]],
    topicsRu: [["Тема"], ["Тема 2"]],
    questionState: null,
    catInBagState: null,
    auctionState: null,
    finalRoundState: null,
    devMode: false,
    language: "en",
    ...overrides,
  };
}

export function setupOnboardingDone() {
  localStorage.setItem(
    "quiz-show-onboarding-v1",
    JSON.stringify({ done: true, seen: ["setup", "board", "question"] }),
  );
}
