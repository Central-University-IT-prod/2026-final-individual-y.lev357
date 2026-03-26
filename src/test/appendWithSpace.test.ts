import { describe, expect, it } from "vitest";
import { appendWithSpace } from "@/lib/appendWithSpace";

describe("appendWithSpace", () => {
  it("returns chunk when current is empty", () => {
    expect(appendWithSpace("", "hello")).toBe("hello");
  });

  it("appends with one space when both are non-empty", () => {
    expect(appendWithSpace("hello", "world")).toBe("hello world");
  });

  it("trims both values and ignores empty chunk", () => {
    expect(appendWithSpace("  hello  ", "   ")).toBe("hello");
    expect(appendWithSpace("  hello  ", "  world  ")).toBe("hello world");
  });
});
