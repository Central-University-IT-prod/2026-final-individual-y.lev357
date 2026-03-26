import { renderHook, act } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";

type ErrorType =
  | "not-allowed"
  | "service-not-allowed"
  | "no-speech"
  | "network";
interface MockResultEvent {
  results: Array<Array<{ transcript: string }>>;
}
interface MockErrorEvent {
  error: ErrorType;
}

class MockSpeechRecognition {
  static latest: MockSpeechRecognition | null = null;

  lang = "en-US";
  interimResults = false;
  continuous = false;
  maxAlternatives = 1;

  onstart: (() => void) | null = null;
  onresult: ((event: MockResultEvent) => void) | null = null;
  onerror: ((event: MockErrorEvent) => void) | null = null;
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

  emitError(error: ErrorType) {
    this.onerror?.({ error });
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

describe("useSpeechRecognition", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    MockSpeechRecognition.latest = null;
  });

  it("reports unsupported browser after start attempt", () => {
    setRecognitionSupport(false);

    const { result } = renderHook(() =>
      useSpeechRecognition({ language: "en", onTranscript: vi.fn() }),
    );

    expect(result.current.isSupported).toBe(false);
    act(() => {
      result.current.startListening();
    });
    expect(result.current.errorKey).toBe("voice_input_not_supported");
  });

  it("starts and stops listening", () => {
    setRecognitionSupport(true);

    const { result } = renderHook(() =>
      useSpeechRecognition({ language: "en", onTranscript: vi.fn() }),
    );

    act(() => {
      result.current.startListening();
    });
    expect(result.current.isListening).toBe(true);

    act(() => {
      result.current.stopListening();
    });
    expect(result.current.isListening).toBe(false);
  });

  it("forwards recognized transcript", () => {
    setRecognitionSupport(true);
    const onTranscript = vi.fn();

    const { result } = renderHook(() =>
      useSpeechRecognition({ language: "en", onTranscript }),
    );

    act(() => {
      result.current.startListening();
    });

    act(() => {
      MockSpeechRecognition.latest?.emitResult("hello world");
    });

    expect(onTranscript).toHaveBeenCalledWith("hello world");
  });

  it("maps permission denied errors", () => {
    setRecognitionSupport(true);

    const { result } = renderHook(() =>
      useSpeechRecognition({ language: "en", onTranscript: vi.fn() }),
    );

    act(() => {
      result.current.startListening();
      MockSpeechRecognition.latest?.emitError("not-allowed");
    });

    expect(result.current.errorKey).toBe("voice_input_permission_denied");
  });
});
