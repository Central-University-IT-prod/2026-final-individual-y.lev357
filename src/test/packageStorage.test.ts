import { describe, expect, it } from "vitest";
import { getDefaultPackage, validatePackage } from "@/lib/packageStorage";

describe("packageStorage media validation", () => {
  it("accepts package without media fields", () => {
    const pkg = getDefaultPackage();
    const result = validatePackage(pkg);
    expect(result.valid).toBe(true);
  });

  it("accepts valid image URL media", () => {
    const pkg = getDefaultPackage();
    pkg.round1Topics[0].questions[0].media = {
      type: "image",
      src: "https://example.com/photo.jpg",
      alt: "Sample image",
    };

    const result = validatePackage(pkg);
    expect(result.valid).toBe(true);
  });

  it("accepts valid direct video URL media", () => {
    const pkg = getDefaultPackage();
    pkg.finalRound.question.media = {
      type: "video",
      src: "https://cdn.example.com/clip.webm?token=abc",
      captionsSrc: "https://cdn.example.com/clip.en.vtt?token=abc",
    };

    const result = validatePackage(pkg);
    expect(result.valid).toBe(true);
  });

  it("rejects unsupported video URLs", () => {
    const pkg = getDefaultPackage();
    pkg.round1Topics[0].questions[1].media = {
      type: "video",
      src: "https://youtube.com/watch?v=123",
      captionsSrc: "https://cdn.example.com/clip.en.vtt",
    };

    const result = validatePackage(pkg);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.field.endsWith(".media.src"))).toBe(
      true,
    );
  });

  it("rejects video media without captions URL", () => {
    const pkg = getDefaultPackage();
    pkg.round1Topics[0].questions[1].media = {
      type: "video",
      src: "https://cdn.example.com/clip.mp4",
    };

    const result = validatePackage(pkg);
    expect(result.valid).toBe(false);
    expect(
      result.errors.some((e) => e.field.endsWith(".media.captionsSrc")),
    ).toBe(true);
  });

  it("rejects non-vtt captions URL", () => {
    const pkg = getDefaultPackage();
    pkg.round1Topics[0].questions[1].media = {
      type: "video",
      src: "https://cdn.example.com/clip.mp4",
      captionsSrc: "https://cdn.example.com/clip.srt",
    };

    const result = validatePackage(pkg);
    expect(result.valid).toBe(false);
    expect(
      result.errors.some((e) => e.field.endsWith(".media.captionsSrc")),
    ).toBe(true);
  });
});
