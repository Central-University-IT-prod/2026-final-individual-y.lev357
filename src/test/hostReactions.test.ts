import { describe, expect, it } from "vitest";
import type { HostReactionEvent } from "@/types/game";
import { HOST_PHRASES, pickHostPhrase } from "@/lib/hostReactions";

const EVENTS: HostReactionEvent[] = [
  "gameStart",
  "correctAnswer",
  "incorrectAnswer",
  "longPause",
  "auction",
  "catInBag",
  "roundTransition",
  "finalRound",
];

describe("hostReactions", () => {
  it("provides at least five phrases per event in both languages", () => {
    for (const language of ["en", "ru"] as const) {
      for (const event of EVENTS) {
        expect(HOST_PHRASES[language][event].length).toBeGreaterThanOrEqual(5);
      }
    }
  });

  it("returns a phrase for every event and language", () => {
    for (const language of ["en", "ru"] as const) {
      for (const event of EVENTS) {
        const phrase = pickHostPhrase(event, language, {});
        expect(typeof phrase).toBe("string");
        expect(phrase.length).toBeGreaterThan(0);
      }
    }
  });

  it("does not immediately repeat the previous phrase for the same event", () => {
    for (const language of ["en", "ru"] as const) {
      for (const event of EVENTS) {
        const first = pickHostPhrase(event, language, {});
        const second = pickHostPhrase(event, language, { [event]: first });
        expect(second).not.toBe(first);
      }
    }
  });
});
