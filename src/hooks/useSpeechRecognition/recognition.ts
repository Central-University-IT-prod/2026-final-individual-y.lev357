import type { SpeechRecognitionConstructor } from "./types";

export function getRecognitionConstructor(): SpeechRecognitionConstructor | null {
  const maybeWindow = window as Window & {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };

  return (
    maybeWindow.SpeechRecognition || maybeWindow.webkitSpeechRecognition || null
  );
}
