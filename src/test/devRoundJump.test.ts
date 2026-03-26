import { describe, expect, it } from "vitest";
import { gameReducer } from "@/lib/gameLogic";
import { createState } from "./useHostReactions/fixtures";

describe("dev round jump", () => {
  it("jumps from round 1 to round 2 via round 1 summary", () => {
    const state = createState({ phase: "board", currentRound: 1 });
    const next = gameReducer(state, {
      type: "DEV_JUMP_TO_ROUND",
      targetRound: 2,
    });

    expect(next.phase).toBe("roundSummary");
    expect(next.currentRound).toBe(1);
  });

  it("jumps from round 2 to final via round 2 summary", () => {
    const state = createState({
      phase: "board",
      currentRound: 2,
      players: createState().players.map((player, index) => ({
        ...player,
        score: index === 0 ? 100 : 0,
      })),
    });
    const next = gameReducer(state, {
      type: "DEV_JUMP_TO_ROUND",
      targetRound: "final",
    });

    expect(next.phase).toBe("roundSummary");
    expect(next.currentRound).toBe(2);
  });

  it("goes backward from final to round 2 board and clears final state", () => {
    const state = createState({
      phase: "finalQuestion",
      currentRound: 2,
      finalRoundState: {
        topic: "Topic",
        topicRu: "Тема",
        question: {
          text: "Q",
          textRu: "В",
          answer: "A",
          answerRu: "А",
        },
        subPhase: "answering",
        eligiblePlayers: [0],
        currentPlayerIdx: 0,
        bets: { 0: 100 },
        answers: {},
        timerEndTime: Date.now() + 1000,
      },
    });
    const next = gameReducer(state, {
      type: "DEV_JUMP_TO_ROUND",
      targetRound: 2,
    });

    expect(next.phase).toBe("board");
    expect(next.currentRound).toBe(2);
    expect(next.finalRoundState).toBeNull();
  });

  it("goes backward from round 2 to round 1 board", () => {
    const state = createState({ phase: "board", currentRound: 2 });
    const next = gameReducer(state, {
      type: "DEV_JUMP_TO_ROUND",
      targetRound: 1,
    });

    expect(next.phase).toBe("board");
    expect(next.currentRound).toBe(1);
  });

  it("clears transient states on jump", () => {
    const state = createState({
      phase: "question",
      currentRound: 2,
      questionState: {
        row: 0,
        col: 0,
        subPhase: "answering",
        buzzedPlayer: 0,
        attemptsUsed: [],
        timerEndTime: Date.now() + 1000,
        lastAnswer: null,
        wasCorrect: null,
        isExact: null,
        originalSelector: 0,
      },
      catInBagState: {
        row: 0,
        col: 0,
        subPhase: "feedback",
        selectedPlayer: 0,
        bet: 100,
        openerPlayer: 0,
        timerEndTime: null,
        lastAnswer: null,
        wasCorrect: null,
        isExact: null,
      },
      auctionState: {
        row: 0,
        col: 0,
        subPhase: "feedback",
        currentBidder: 0,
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
      finalRoundState: {
        topic: "Topic",
        topicRu: "Тема",
        question: {
          text: "Q",
          textRu: "В",
          answer: "A",
          answerRu: "А",
        },
        subPhase: "topic",
        eligiblePlayers: [0],
        currentPlayerIdx: 0,
        bets: {},
        answers: {},
        timerEndTime: null,
      },
    });
    const next = gameReducer(state, {
      type: "DEV_JUMP_TO_ROUND",
      targetRound: 1,
    });

    expect(next.questionState).toBeNull();
    expect(next.catInBagState).toBeNull();
    expect(next.auctionState).toBeNull();
    expect(next.finalRoundState).toBeNull();
  });

  it("normalizes selector to player bounds", () => {
    const state = createState({ phase: "board", currentSelector: 100 });
    const next = gameReducer(state, {
      type: "DEV_JUMP_TO_ROUND",
      targetRound: 1,
    });

    expect(next.currentSelector).toBe(state.players.length - 1);
  });
});
