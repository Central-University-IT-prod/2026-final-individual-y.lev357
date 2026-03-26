import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import VoiceAnswerInput from "@/components/game/VoiceAnswerInput";

const toastMock = vi.fn();

vi.mock("@/components/ui/sonner", () => ({
  toast: (...args: unknown[]) => toastMock(...args),
}));

class MockSpeechRecognition {
  static latest: MockSpeechRecognition | null = null;

  lang = "en-US";
  interimResults = false;
  continuous = false;
  maxAlternatives = 1;

  onstart: (() => void) | null = null;
  onresult:
    | ((event: { results: Array<Array<{ transcript: string }>> }) => void)
    | null = null;
  onerror:
    | ((event: {
        error: "not-allowed" | "service-not-allowed" | "no-speech" | "network";
      }) => void)
    | null = null;
  onend: (() => void) | null = null;

  start() {
    this.onstart?.();
  }

  stop() {
    this.onend?.();
  }

  emitResult(transcript: string) {
    this.onresult?.({ results: [[{ transcript }]] });
  }

  constructor() {
    MockSpeechRecognition.latest = this;
  }
}

function setRecognitionSupport(enabled: boolean) {
  const maybeWindow = window as Window & {
    SpeechRecognition?: typeof MockSpeechRecognition;
    webkitSpeechRecognition?: typeof MockSpeechRecognition;
  };

  if (enabled) {
    maybeWindow.webkitSpeechRecognition = MockSpeechRecognition;
    delete maybeWindow.SpeechRecognition;
    return;
  }

  delete maybeWindow.webkitSpeechRecognition;
  delete maybeWindow.SpeechRecognition;
}

describe("VoiceAnswerInput", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    toastMock.mockClear();
    MockSpeechRecognition.latest = null;
  });

  it("shows toast warning when recognition is unavailable after interaction", () => {
    setRecognitionSupport(false);

    render(<VoiceAnswerInput language="en" onTranscript={vi.fn()} />);

    const button = screen.getByRole("button");
    fireEvent.pointerDown(button);
    expect(toastMock).toHaveBeenCalledWith(
      "⚠️ Voice input is not supported in this browser",
      expect.objectContaining({
        position: "top-center",
        closeButton: false,
        className: "bg-amber-500/90 text-black border-0",
      }),
    );
  });

  it("starts on hold and passes transcript", () => {
    setRecognitionSupport(true);
    const onTranscript = vi.fn();

    render(<VoiceAnswerInput language="en" onTranscript={onTranscript} />);

    const button = screen.getByRole("button");
    fireEvent.pointerDown(button);

    MockSpeechRecognition.latest?.emitResult("spoken text");
    expect(onTranscript).toHaveBeenCalledWith("spoken text");

    fireEvent.pointerUp(button);
  });
});
