import type { GameState } from "@/types/game";

const STORAGE_KEY = "quiz-show-game-state";

function hasValidCoreCollections(state: Partial<GameState>): boolean {
  return (
    Array.isArray(state.players) &&
    Array.isArray(state.boards) &&
    state.boards.length >= 2 &&
    Array.isArray(state.topics) &&
    state.topics.length >= 2 &&
    Array.isArray(state.topicsRu) &&
    state.topicsRu.length >= 2
  );
}

function isValidStoredState(state: unknown): state is GameState {
  if (!state || typeof state !== "object") return false;
  const candidate = state as Partial<GameState>;
  return (
    typeof candidate.phase === "string" &&
    typeof candidate.currentRound === "number" &&
    hasValidCoreCollections(candidate)
  );
}

export function saveState(state: GameState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore persistence failures (e.g. storage quota/private mode).
  }
}

export function loadState(): GameState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const state = JSON.parse(raw);
    if (isValidStoredState(state)) return state;
  } catch {
    // Ignore invalid/legacy payloads and fall back to fresh state.
  }
  return null;
}

export function clearState() {
  localStorage.removeItem(STORAGE_KEY);
}
