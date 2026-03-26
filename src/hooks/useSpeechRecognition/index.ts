import { useCallback, useEffect, useRef, useState } from "react";
import { mapErrorToKey, mapStartExceptionToKey } from "./errors";
import { getRecognitionConstructor } from "./recognition";
import type {
  RecognitionLang,
  SpeechRecognition,
  SpeechRecognitionErrorEventLike,
  SpeechRecognitionEventLike,
  UseSpeechRecognitionOptions,
  UseSpeechRecognitionResult,
  SpeechRecognitionErrorKey,
} from "./types";

export function useSpeechRecognition({
  language,
  onTranscript,
}: UseSpeechRecognitionOptions): UseSpeechRecognitionResult {
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const onTranscriptRef = useRef(onTranscript);
  const [errorKey, setErrorKey] = useState<SpeechRecognitionErrorKey | null>(
    null,
  );
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    onTranscriptRef.current = onTranscript;
  }, [onTranscript]);

  const isSupported = !!getRecognitionConstructor();

  const getOrCreateRecognition = useCallback(() => {
    if (recognitionRef.current) return recognitionRef.current;
    const RecognitionCtor = getRecognitionConstructor();
    if (!RecognitionCtor) return null;

    let recognition: SpeechRecognition;
    try {
      recognition = new RecognitionCtor();
    } catch {
      return null;
    }

    recognition.interimResults = false;
    recognition.continuous = false;
    recognition.maxAlternatives = 1;
    recognition.onstart = () => {
      setErrorKey(null);
      setIsListening(true);
      setIsProcessing(false);
    };
    recognition.onresult = (event: SpeechRecognitionEventLike) => {
      const result = event.results[0]?.[0]?.transcript?.trim() || "";
      if (result) onTranscriptRef.current(result);
    };
    recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
      setErrorKey(mapErrorToKey(event.error));
      setIsListening(false);
      setIsProcessing(false);
    };
    recognition.onend = () => {
      setIsListening(false);
      setIsProcessing(false);
    };

    recognitionRef.current = recognition;
    return recognition;
  }, []);

  const stopListening = useCallback(() => {
    if (!recognitionRef.current || !isListening) return;
    setIsProcessing(true);
    recognitionRef.current.stop();
  }, [isListening]);

  const startListening = useCallback(() => {
    const recognition = getOrCreateRecognition();
    if (!recognition) {
      setErrorKey("voice_input_not_supported");
      return;
    }

    try {
      recognition.lang = (
        language === "ru" ? "ru-RU" : "en-US"
      ) as RecognitionLang;
      setErrorKey(null);
      setIsProcessing(false);
      recognition.start();
    } catch (error) {
      setErrorKey(mapStartExceptionToKey(error));
      setIsProcessing(false);
    }
  }, [getOrCreateRecognition, language]);

  const resetError = useCallback(() => {
    setErrorKey(null);
  }, []);

  useEffect(() => {
    return () => {
      const recognition = recognitionRef.current;
      if (!recognition) return;
      recognition.onstart = null;
      recognition.onresult = null;
      recognition.onerror = null;
      recognition.onend = null;
      recognition.stop();
      recognitionRef.current = null;
    };
  }, []);

  return {
    isSupported,
    isListening,
    isProcessing,
    errorKey,
    startListening,
    stopListening,
    resetError,
  };
}
