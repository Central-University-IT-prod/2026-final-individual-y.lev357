import { describe, expect, it } from "vitest";
import { buildBoard } from "@/lib/boardBuilder";
import { getDefaultPackage } from "@/lib/packageStorage";

describe("boardBuilder media wiring", () => {
  it("preserves regular question media on the board", () => {
    const pkg = getDefaultPackage();
    pkg.round1Topics[0].questions[0].media = {
      type: "image",
      src: "https://example.com/q1.png",
      alt: "Question 1",
    };

    const { board } = buildBoard(1, pkg.round1Topics, pkg.catInBagQuestions);
    expect(board[0][0].type).toBe("regular");
    expect(board[0][0].question.media).toEqual(
      pkg.round1Topics[0].questions[0].media,
    );
  });
});
