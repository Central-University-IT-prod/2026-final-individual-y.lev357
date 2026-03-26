import { useEffect } from "react";
import { voiceoverManager } from "@/lib/voiceoverManager";
import type { RegularQuestionProps } from "./types";

interface Params {
  state: RegularQuestionProps["state"];
  qs: NonNullable<RegularQuestionProps["state"]["questionState"]>;
  hasSpoken: boolean;
  setHasSpoken: (v: boolean) => void;
  setIsOnboardingPaused: (v: boolean) => void;
  dispatch: RegularQuestionProps["dispatch"];
}

export function useQuestionEffects({
  state,
  qs,
  hasSpoken,
  setHasSpoken,
  setIsOnboardingPaused,
  dispatch,
}: Params) {
  useEffect(() => {
    if (qs.subPhase !== "reading") return;
    const handler = (e: KeyboardEvent) => {
      const idx = state.players.findIndex((p) => p.key === e.code);
      if (idx >= 0 && !qs.attemptsUsed.includes(idx)) {
        e.preventDefault();
        dispatch({ type: "BUZZ_IN", playerIndex: idx });
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [qs.subPhase, qs.attemptsUsed, state.players, dispatch]);

  useEffect(() => {
    if (qs.subPhase === "reading" && !hasSpoken) {
      const text =
        state.language === "ru"
          ? state.boards[state.currentRound - 1][qs.row][qs.col].question.textRu
          : state.boards[state.currentRound - 1][qs.row][qs.col].question.text;
      voiceoverManager.speak(text, state.language);
      setHasSpoken(true);
    }
    return () => voiceoverManager.stop();
  }, [qs.subPhase, hasSpoken, state, qs.row, qs.col, setHasSpoken]);

  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (
        event as CustomEvent<{ active?: boolean; stage?: string }>
      ).detail;
      if (!detail || detail.stage !== "question") return;
      setIsOnboardingPaused(Boolean(detail.active));
    };
    window.addEventListener("quiz-onboarding-active", handler as EventListener);
    return () =>
      window.removeEventListener(
        "quiz-onboarding-active",
        handler as EventListener,
      );
  }, [setIsOnboardingPaused]);
}
