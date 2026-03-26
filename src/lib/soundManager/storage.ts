import type { SoundSettings } from "./types";

const STORAGE_KEY = "quiz-show-sound-settings";

export function loadSettings(): SoundSettings {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error("Failed to load sound settings:", e);
  }
  return { volume: 70, muted: false };
}

export function saveSettings(settings: SoundSettings): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error("Failed to save sound settings:", e);
  }
}
