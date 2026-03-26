export type SpeechRecognitionErrorKey =
  | "voice_input_not_supported"
  | "voice_input_permission_denied"
  | "voice_input_no_speech"
  | "voice_input_error_generic";

export type RecognitionLang = "en-US" | "ru-RU";

interface SpeechRecognitionAlternative {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  [index: number]: SpeechRecognitionAlternative | undefined;
}

export interface SpeechRecognitionResultListLike {
  [index: number]: SpeechRecognitionResultLike | undefined;
}

export interface SpeechRecognitionEventLike extends Event {
  results: SpeechRecognitionResultListLike;
}

export interface SpeechRecognitionErrorEventLike extends Event {
  error: string;
}

export interface SpeechRecognition extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export interface SpeechRecognitionConstructor {
  new (): SpeechRecognition;
}

export interface UseSpeechRecognitionOptions {
  language: "en" | "ru";
  onTranscript: (text: string) => void;
}

export interface UseSpeechRecognitionResult {
  isSupported: boolean;
  isListening: boolean;
  isProcessing: boolean;
  errorKey: SpeechRecognitionErrorKey | null;
  startListening: () => void;
  stopListening: () => void;
  resetError: () => void;
}
