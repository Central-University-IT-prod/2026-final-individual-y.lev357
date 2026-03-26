import type { SpeechRecognitionErrorKey } from "./types";

export function mapErrorToKey(error: string): SpeechRecognitionErrorKey {
  if (error === "not-allowed" || error === "service-not-allowed") {
    return "voice_input_permission_denied";
  }
  if (error === "no-speech") {
    return "voice_input_no_speech";
  }
  return "voice_input_error_generic";
}

export function mapStartExceptionToKey(
  error: unknown,
): SpeechRecognitionErrorKey {
  if (error instanceof DOMException) {
    if (error.name === "NotAllowedError" || error.name === "SecurityError") {
      return "voice_input_permission_denied";
    }
  }
  return "voice_input_error_generic";
}
