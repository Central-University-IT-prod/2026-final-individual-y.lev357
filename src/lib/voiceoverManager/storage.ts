import type { VoiceoverSettings } from "./types";

const STORAGE_KEY = "quiz-show-voiceover-settings";

export function loadSettings(): VoiceoverSettings {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error("Failed to load voiceover settings:", e);
  }
  return { enabled: true, rate: 1.0 };
}

export function saveSettings(settings: VoiceoverSettings): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error("Failed to save voiceover settings:", e);
  }
}
