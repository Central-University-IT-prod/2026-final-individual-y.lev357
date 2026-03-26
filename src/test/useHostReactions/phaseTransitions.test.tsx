import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useHostReactions } from "@/hooks/useHostReactions";
import { createState, setupOnboardingDone } from "./fixtures";

describe("useHostReactions phase transitions", () => {
  beforeEach(setupOnboardingDone);
  afterEach(() => vi.useRealTimers());

  it("emits expected events for key phase transitions and answer feedback", async () => {
    const { result, rerender } = renderHook(
      ({ state }) => useHostReactions(state),
      {
        initialProps: { state: createState({ phase: "setup" }) },
      },
    );

    act(() => rerender({ state: createState({ phase: "board" }) }));
    await waitFor(() =>
      expect(result.current.currentReaction?.event).toBe("gameStart"),
    );

    act(() => {
      rerender({
        state: createState({
          phase: "question",
          questionState: {
            row: 0,
            col: 0,
            subPhase: "feedback",
            buzzedPlayer: 0,
            attemptsUsed: [0],
            timerEndTime: Date.now() + 30000,
            lastAnswer: "A",
            wasCorrect: true,
            isExact: true,
            originalSelector: 0,
          },
        }),
      });
    });
    await waitFor(() =>
      expect(result.current.currentReaction?.event).toBe("correctAnswer"),
    );

    act(() => {
      rerender({
        state: createState({
          phase: "auction",
          auctionState: {
            row: 0,
            col: 0,
            subPhase: "feedback",
            currentBidder: 1,
            highestBid: 100,
            highestBidder: 0,
            passedPlayers: [],
            allInPlayers: [],
            openerPlayer: 0,
            timerEndTime: null,
            lastAnswer: "wrong",
            wasCorrect: false,
            isExact: false,
          },
        }),
      });
    });
    await waitFor(() =>
      expect(result.current.currentReaction?.event).toBe("incorrectAnswer"),
    );

    act(() =>
      rerender({
        state: createState({ phase: "roundSummary", currentRound: 1 }),
      }),
    );
    await waitFor(() =>
      expect(result.current.currentReaction?.event).toBe("roundTransition"),
    );

    act(() =>
      rerender({ state: createState({ phase: "board", currentRound: 2 }) }),
    );
    await waitFor(() =>
      expect(result.current.currentReaction?.event).toBe("roundTransition"),
    );

    act(() => {
      rerender({
        state: createState({
          phase: "finalTopic",
          finalRoundState: {
            topic: "Final",
            topicRu: "Финал",
            question: {
              text: "Final Q",
              textRu: "Финальный В",
              answer: "Final A",
              answerRu: "Финальный О",
            },
            subPhase: "topic",
            eligiblePlayers: [0, 1],
            currentPlayerIdx: 0,
            bets: {},
            answers: {},
            timerEndTime: null,
          },
        }),
      });
    });
    await waitFor(() =>
      expect(result.current.currentReaction?.event).toBe("finalRound"),
    );
  });
});
