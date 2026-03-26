import { describe, it, expect } from "vitest";
import { checkAnswer } from "../lib/answerCheck";

describe("checkAnswer", () => {
  it("should match exact numeric answers", () => {
    expect(checkAnswer("1989", "1989").correct).toBe(true);
  });

  it("should not match numeric answers with a single digit mismatch (the bug)", () => {
    expect(checkAnswer("1969", "1989").correct).toBe(false);
  });

  it("should not match partial years", () => {
    expect(checkAnswer("198", "1989").correct).toBe(false);
  });

  it("should match answers with extra words if they contain the exact digits", () => {
    expect(checkAnswer("1989 AD", "1989").correct).toBe(true);
    expect(checkAnswer("1989", "1989 AD").correct).toBe(true);
    expect(checkAnswer("in 1989", "1989").correct).toBe(true);
  });

  it("should still allow typos for non-numeric answers", () => {
    expect(checkAnswer("Mars", "Mars").correct).toBe(true);
    expect(checkAnswer("Mara", "Mars").correct).toBe(true); // 1 typo allowed
    expect(checkAnswer("Steven Spilberg", "Steven Spielberg").correct).toBe(
      true,
    ); // 1 typo allowed
  });

  it("should enforce exact digits when the correct answer has them", () => {
    expect(checkAnswer("79", "79 AD").correct).toBe(true);
    expect(checkAnswer("80", "79 AD").correct).toBe(false);
    expect(checkAnswer("room 102", "room 101").correct).toBe(false);
  });

  it("should match across languages and return the correct matchedAnswer", () => {
    const options = ["Terminator", "Терминатор"];

    const resEn = checkAnswer("Terminator", options);
    expect(resEn.matchedAnswer).toBe("Terminator");

    const resRu = checkAnswer("Терминатор", options);
    expect(resRu.matchedAnswer).toBe("Терминатор");

    const resEnFuzzy = checkAnswer("Terminater", options);
    expect(resEnFuzzy.correct).toBe(true);
    expect(resEnFuzzy.matchedAnswer).toBe("Terminator");

    const resRuFuzzy = checkAnswer("Терминатар", options);
    expect(resRuFuzzy.correct).toBe(true);
    expect(resRuFuzzy.matchedAnswer).toBe("Терминатор");
  });
});
