import type { GameState, HostReactionEvent } from "@/types/game";
import type { FeedbackStateSlice } from "./types";

function isSameFeedbackState(
  prevSlice: FeedbackStateSlice | null | undefined,
  currentSlice: FeedbackStateSlice,
): boolean {
  return (
    prevSlice?.subPhase === "feedback" &&
    prevSlice.wasCorrect === currentSlice.wasCorrect &&
    prevSlice.lastAnswer === currentSlice.lastAnswer
  );
}

function feedbackReactionByPhase(
  phase: GameState["phase"],
  expectedPhase: GameState["phase"],
  prevSlice: FeedbackStateSlice | null | undefined,
  currentSlice: FeedbackStateSlice | null | undefined,
): HostReactionEvent | null {
  if (phase !== expectedPhase || !currentSlice) return null;
  if (currentSlice.subPhase !== "feedback" || currentSlice.wasCorrect === null)
    return null;
  if (isSameFeedbackState(prevSlice, currentSlice)) return null;
  return currentSlice.wasCorrect ? "correctAnswer" : "incorrectAnswer";
}

function getQuestionFeedbackReaction(
  prev: GameState,
  state: GameState,
): HostReactionEvent | null {
  return feedbackReactionByPhase(
    state.phase,
    "question",
    prev.questionState,
    state.questionState,
  );
}

function getCatFeedbackReaction(
  prev: GameState,
  state: GameState,
): HostReactionEvent | null {
  return feedbackReactionByPhase(
    state.phase,
    "catInBag",
    prev.catInBagState,
    state.catInBagState,
  );
}

function getAuctionFeedbackReaction(
  prev: GameState,
  state: GameState,
): HostReactionEvent | null {
  return feedbackReactionByPhase(
    state.phase,
    "auction",
    prev.auctionState,
    state.auctionState,
  );
}

export function reactionForFeedbackTransition(
  prev: GameState,
  state: GameState,
): HostReactionEvent | null {
  const questionReaction = getQuestionFeedbackReaction(prev, state);
  if (questionReaction) return questionReaction;

  const catReaction = getCatFeedbackReaction(prev, state);
  if (catReaction) return catReaction;

  return getAuctionFeedbackReaction(prev, state);
}
