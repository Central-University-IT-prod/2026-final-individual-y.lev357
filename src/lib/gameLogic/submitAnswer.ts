import type { GameState } from "@/types/game";
import { handleSubmitQuestionAnswer } from "./submitQuestionAnswer";
import { handleSubmitCatInBagAnswer } from "./submitCatInBagAnswer";
import { handleSubmitAuctionAnswer } from "./submitAuctionAnswer";

export function handleSubmitAnswer(
  state: GameState,
  answer: string,
): GameState {
  if (state.phase === "question" && state.questionState) {
    return handleSubmitQuestionAnswer(state, answer);
  }
  if (state.phase === "catInBag" && state.catInBagState) {
    return handleSubmitCatInBagAnswer(state, answer);
  }
  if (state.phase === "auction" && state.auctionState) {
    return handleSubmitAuctionAnswer(state, answer);
  }
  return state;
}
