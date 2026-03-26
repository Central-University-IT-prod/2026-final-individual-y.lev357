import type { GameState } from "@/types/game";
import { buildBoard } from "../boardBuilder";
import { getActivePackage, getDefaultPackage } from "../packageStorage";

export function initialState(): GameState {
  const pkg = getActivePackage() || getDefaultPackage();
  const r1 = buildBoard(1, pkg.round1Topics, pkg.catInBagQuestions);
  const r2 = buildBoard(2, pkg.round2Topics, pkg.catInBagQuestions);

  return {
    phase: "setup",
    players: [],
    playerStats: [],
    currentRound: 1,
    currentSelector: 0,
    boards: [r1.board, r2.board],
    topics: [r1.topics, r2.topics],
    topicsRu: [r1.topicsRu, r2.topicsRu],
    questionState: null,
    catInBagState: null,
    auctionState: null,
    finalRoundState: null,
    devMode: false,
    language: "en",
  };
}
