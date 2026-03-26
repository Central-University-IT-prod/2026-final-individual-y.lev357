import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useHostReactions } from "@/hooks/useHostReactions";
import { createState, setupOnboardingDone } from "./fixtures";

describe("useHostReactions timer behavior", () => {
  beforeEach(setupOnboardingDone);
  afterEach(() => vi.useRealTimers());

  it("fires longPause once per timer signature and not on unrelated rerenders", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-02-20T10:00:00.000Z"));

    const timerEnd = Date.now() + 30000;
    const stateWithTimer = createState({
      phase: "question",
      questionState: {
        row: 0,
        col: 0,
        subPhase: "reading",
        buzzedPlayer: null,
        attemptsUsed: [],
        timerEndTime: timerEnd,
        lastAnswer: null,
        wasCorrect: null,
        isExact: null,
        originalSelector: 0,
      },
    });

    const { result, rerender } = renderHook(
      ({ state }) => useHostReactions(state),
      {
        initialProps: { state: stateWithTimer },
      },
    );

    act(() => vi.advanceTimersByTime(14999));
    expect(result.current.currentReaction).toBeNull();

    act(() => vi.advanceTimersByTime(1));
    expect(result.current.currentReaction?.event).toBe("longPause");
    const firstTimestamp = result.current.currentReaction!.timestamp;

    act(() => {
      rerender({ state: { ...stateWithTimer, currentSelector: 1 } });
      vi.advanceTimersByTime(5000);
    });
    expect(result.current.currentReaction).toBeNull();

    act(() => {
      rerender({
        state: createState({
          phase: "auction",
          auctionState: {
            row: 0,
            col: 0,
            subPhase: "bidding",
            currentBidder: 1,
            highestBid: 100,
            highestBidder: 0,
            passedPlayers: [],
            allInPlayers: [],
            openerPlayer: 0,
            timerEndTime: null,
            lastAnswer: null,
            wasCorrect: null,
            isExact: null,
          },
        }),
      });
    });
    expect(result.current.currentReaction?.event).toBe("auction");

    const nextTimerEnd = Date.now() + 30000;
    const nextState = {
      ...stateWithTimer,
      questionState: {
        ...stateWithTimer.questionState!,
        timerEndTime: nextTimerEnd,
      },
    };
    act(() => rerender({ state: nextState }));
    act(() => vi.advanceTimersByTime(15000));

    expect(result.current.currentReaction?.event).toBe("longPause");
    expect(result.current.currentReaction!.timestamp).toBeGreaterThanOrEqual(
      firstTimestamp,
    );
  });
});
