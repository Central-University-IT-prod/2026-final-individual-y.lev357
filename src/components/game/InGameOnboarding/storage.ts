import type { OnboardingStage, OnboardingState } from "./types";

const STORAGE_KEY = "quiz-show-onboarding-v1";

function isOnboardingStage(value: unknown): value is OnboardingStage {
  return value === "setup" || value === "board" || value === "question";
}

export function loadOnboardingState(): OnboardingState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { done: false, seen: [] };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return { done: false, seen: [] };
    if (parsed.done === true) return { done: true, seen: [] };
    if (Array.isArray(parsed.seen)) {
      return { done: false, seen: parsed.seen.filter(isOnboardingStage) };
    }
  } catch {
    // Ignore invalid storage value and fallback to default.
  }
  return { done: false, seen: [] };
}

export function saveOnboardingState(state: OnboardingState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors to avoid blocking the game.
  }
}
