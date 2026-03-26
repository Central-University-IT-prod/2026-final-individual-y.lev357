import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type {
  GameState,
  HostReactionEvent,
  HostReactionPayload,
} from "@/types/game";
import { HOST_PROFILE, pickHostPhrase } from "@/lib/hostReactions";
import { reactionForFeedbackTransition } from "./feedbackReactions";
import {
  reactionForPhaseTransition,
  shouldDelayBoardIntro,
} from "./phaseTransitions";
import { getActiveTimerInfo } from "./timerInfo";

export function useHostReactions(state: GameState) {
  const prevStateRef = useRef<GameState | null>(null);
  const lastPhraseByEventRef = useRef<
    Partial<Record<HostReactionEvent, string>>
  >({});
  const firedTimersRef = useRef<Set<string>>(new Set());
  const pendingBoardIntroRef = useRef(false);
  const [currentReaction, setCurrentReaction] =
    useState<HostReactionPayload | null>(null);

  const hostProfile = useMemo(
    () => HOST_PROFILE[state.language],
    [state.language],
  );

  const emitReaction = useCallback(
    (event: HostReactionEvent) => {
      const phrase = pickHostPhrase(
        event,
        state.language,
        lastPhraseByEventRef.current,
      );
      lastPhraseByEventRef.current[event] = phrase;
      setCurrentReaction({ event, text: phrase, timestamp: Date.now() });
    },
    [state.language],
  );

  const [isOnboardingPaused, setIsOnboardingPaused] = useState(false);
  const pauseStartRef = useRef<number | null>(null);
  const pauseAccumulatedRef = useRef<number>(0);
  const currentTimerSignatureRef = useRef<string>("");

  useEffect(() => {
    const onOnboardingEvent = (event: Event) => {
      const detail = (
        event as CustomEvent<{ active?: boolean; stage?: string }>
      ).detail;
      if (detail && detail.active !== undefined) {
        setIsOnboardingPaused(detail.active);
      }

      if (!detail || detail.stage !== "board" || detail.active !== false)
        return;
      if (
        !pendingBoardIntroRef.current ||
        prevStateRef.current?.phase !== "board"
      )
        return;
      pendingBoardIntroRef.current = false;
      emitReaction("gameStart");
    };

    window.addEventListener(
      "quiz-onboarding-active",
      onOnboardingEvent as EventListener,
    );
    return () =>
      window.removeEventListener(
        "quiz-onboarding-active",
        onOnboardingEvent as EventListener,
      );
  }, [emitReaction]);

  useEffect(() => {
    if (!currentReaction) return;
    const reactionTimestamp = currentReaction.timestamp;
    const timeoutId = window.setTimeout(() => {
      setCurrentReaction((prev) =>
        !prev || prev.timestamp !== reactionTimestamp ? prev : null,
      );
    }, 2000);
    return () => window.clearTimeout(timeoutId);
  }, [currentReaction]);

  useLayoutEffect(() => {
    const prev = prevStateRef.current;
    if (!prev) {
      prevStateRef.current = state;
      return;
    }

    if (prev.phase === "setup" && state.phase === "board") {
      if (shouldDelayBoardIntro()) pendingBoardIntroRef.current = true;
      else emitReaction("gameStart");
      prevStateRef.current = state;
      return;
    }

    const feedbackReaction = reactionForFeedbackTransition(prev, state);
    if (feedbackReaction) {
      emitReaction(feedbackReaction);
      prevStateRef.current = state;
      return;
    }

    const phaseReaction = reactionForPhaseTransition(prev, state);
    if (phaseReaction) {
      emitReaction(phaseReaction);
      prevStateRef.current = state;
      return;
    }

    prevStateRef.current = state;
  }, [emitReaction, state]);

  const activeTimer = useMemo(() => getActiveTimerInfo(state), [state]);

  useEffect(() => {
    if (!activeTimer || firedTimersRef.current.has(activeTimer.signature))
      return;

    if (currentTimerSignatureRef.current !== activeTimer.signature) {
      currentTimerSignatureRef.current = activeTimer.signature;
      pauseAccumulatedRef.current = 0;
      pauseStartRef.current = null;
    }

    if (isOnboardingPaused) {
      if (pauseStartRef.current === null) {
        pauseStartRef.current = Date.now();
      }
      return; // Suspend timer while paused
    }

    if (pauseStartRef.current !== null) {
      pauseAccumulatedRef.current += Date.now() - pauseStartRef.current;
      pauseStartRef.current = null;
    }

    const adjustedTriggerMs =
      activeTimer.triggerAtMs + pauseAccumulatedRef.current;
    const delay = Math.max(0, adjustedTriggerMs - Date.now());

    const timeoutId = window.setTimeout(() => {
      if (firedTimersRef.current.has(activeTimer.signature)) return;
      firedTimersRef.current.add(activeTimer.signature);
      emitReaction("longPause");
    }, delay);

    return () => window.clearTimeout(timeoutId);
  }, [activeTimer, isOnboardingPaused, emitReaction]);

  return { hostProfile, currentReaction };
}
