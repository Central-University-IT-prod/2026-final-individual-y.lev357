import { useEffect, useRef, useState } from "react";
import { driver } from "driver.js";
import "driver.js/dist/driver.css";
import { useTranslation } from "react-i18next";
import { getStageSteps } from "./stageSteps";
import { resolveStage } from "./stageResolver";
import { loadOnboardingState, saveOnboardingState } from "./storage";
import type { InGameOnboardingProps, OnboardingState } from "./types";

const ONBOARDING_EVENT = "quiz-onboarding-active";

function isStageSequenceValid(stage: string | null, seen: string[]): boolean {
  if (!stage || seen.includes(stage)) return false;
  if (stage === "setup") return true;
  if (stage === "board") return seen.includes("setup");
  if (stage === "question") return seen.includes("board");
  if (stage === "answering") return seen.includes("question");
  return false;
}

export default function InGameOnboarding({
  state: gameState,
}: InGameOnboardingProps) {
  const { phase, language } = gameState;
  const [state, setState] = useState<OnboardingState>(() =>
    loadOnboardingState(),
  );
  const runningRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const tourRef = useRef<ReturnType<typeof driver> | null>(null);
  const suppressDestroyRef = useRef(false);
  const { t } = useTranslation(undefined, { lng: language });

  useEffect(() => {
    if (state.done || runningRef.current) return;

    const stage = resolveStage(gameState);
    if (!isStageSequenceValid(stage, state.seen)) return;

    if (timerRef.current !== null) window.clearTimeout(timerRef.current);

    timerRef.current = window.setTimeout(() => {
      const stageSteps = getStageSteps(t);
      const currentSteps = stageSteps[stage!].filter((step) => {
        const selector = typeof step.element === "string" ? step.element : "";
        return selector && document.querySelector(selector);
      });

      if (currentSteps.length === 0) return;

      runningRef.current = true;
      window.dispatchEvent(
        new CustomEvent(ONBOARDING_EVENT, { detail: { active: true, stage } }),
      );

      const tour = driver({
        showProgress: true,
        allowClose: true,
        animate: true,
        nextBtnText: t(($) => $["onboarding_next"]),
        prevBtnText: t(($) => $["onboarding_prev"]),
        doneBtnText: t(($) => $["onboarding_done"]),
        steps: currentSteps,
        onDestroyed: () => {
          if (suppressDestroyRef.current) return;
          window.dispatchEvent(
            new CustomEvent(ONBOARDING_EVENT, {
              detail: { active: false, stage },
            }),
          );
          runningRef.current = false;
          setState((prev) => {
            if (prev.seen.includes(stage!)) return prev;
            const seen = [...prev.seen, stage!];
            const done = stage === "answering";
            const next = { done, seen };
            saveOnboardingState(next);
            return next;
          });
        },
      });
      tourRef.current = tour;
      tour.drive();
    }, 250);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      if (tourRef.current) {
        suppressDestroyRef.current = true;
        tourRef.current.destroy();
        window.dispatchEvent(
          new CustomEvent(ONBOARDING_EVENT, {
            detail: { active: false, stage },
          }),
        );
        tourRef.current = null;
        runningRef.current = false;
      }
    };
  }, [phase, gameState, t, state.done, state.seen]);

  useEffect(() => {
    suppressDestroyRef.current = false;
  }, [phase, gameState, t]);

  return null;
}
