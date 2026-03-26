import type { HostReactionEvent } from "@/types/game";
import { HOST_PHRASES } from "./phrases";

export function pickHostPhrase(
  event: HostReactionEvent,
  language: "en" | "ru",
  lastPhraseByEvent: Partial<Record<HostReactionEvent, string>>,
): string {
  const phrases = HOST_PHRASES[language][event];
  if (phrases.length === 0) return "";

  const lastPhrase = lastPhraseByEvent[event];
  if (phrases.length === 1 || !lastPhrase) {
    return phrases[Math.floor(Math.random() * phrases.length)];
  }

  const candidates = phrases.filter((phrase) => phrase !== lastPhrase);
  if (candidates.length === 0) return phrases[0];
  return candidates[Math.floor(Math.random() * candidates.length)];
}
