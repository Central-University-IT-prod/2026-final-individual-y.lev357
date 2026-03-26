import { Mic } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { useTranslation } from "react-i18next";
import { toast } from "@/components/ui/sonner";

interface Props {
  language: "en" | "ru";
  onTranscript: (text: string) => void;
  disabled?: boolean;
}

const VOICE_INPUT_TOAST_DISABLED_KEY = "quiz-show-voice-input-toast-disabled";

export default function VoiceAnswerInput({
  language,
  onTranscript,
  disabled = false,
}: Props) {
  const { t } = useTranslation(undefined, { lng: language });
  const {
    isListening,
    isProcessing,
    errorKey,
    startListening,
    stopListening,
    resetError,
  } = useSpeechRecognition({ language, onTranscript });

  const isDisabled = disabled || isProcessing;
  const lastShownErrorRef = useRef<string | null>(null);

  const handlePointerDown = useCallback(() => {
    if (isDisabled) return;
    resetError();
    startListening();
  }, [isDisabled, resetError, startListening]);

  const handlePointerUp = useCallback(() => {
    if (isDisabled) return;
    stopListening();
  }, [isDisabled, stopListening]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLButtonElement>) => {
      if (isDisabled) return;
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        handlePointerDown();
      }
    },
    [handlePointerDown, isDisabled],
  );

  const handleKeyUp = useCallback(
    (e: React.KeyboardEvent<HTMLButtonElement>) => {
      if (isDisabled) return;
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        handlePointerUp();
      }
    },
    [handlePointerUp, isDisabled],
  );

  useEffect(() => {
    if (!errorKey) {
      lastShownErrorRef.current = null;
      return;
    }
    if (lastShownErrorRef.current === errorKey) return;
    if (localStorage.getItem(VOICE_INPUT_TOAST_DISABLED_KEY) === "true") return;

    lastShownErrorRef.current = errorKey;
    toast(`⚠️ ${t(($) => $[errorKey])}`, {
      position: "top-center",
      closeButton: false,
      className: "bg-amber-500/90 text-black border-0",
      action: {
        label: t(($) => $["voice_input_disable_notifications"]),
        onClick: () => {
          localStorage.setItem(VOICE_INPUT_TOAST_DISABLED_KEY, "true");
          toast(
            t(($) => $["voice_input_notifications_disabled"]),
            {
              position: "top-center",
              closeButton: false,
              className: "bg-amber-500/90 text-black border-0",
            },
          );
        },
      },
    });
  }, [errorKey, t]);

  return (
    <div data-tour="answer-voice" className="flex flex-col items-center gap-1">
      <button
        type="button"
        aria-label={
          isListening
            ? t(($) => $["voice_input_stop"])
            : t(($) => $["voice_input_start"])
        }
        title={
          isListening
            ? t(($) => $["voice_input_stop"])
            : t(($) => $["voice_input_start"])
        }
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onKeyDown={handleKeyDown}
        onKeyUp={handleKeyUp}
        disabled={isDisabled}
        className={`px-5 py-5 rounded-lg border transition-all ${
          isListening
            ? "bg-red-600 text-white border-red-500 shadow-lg shadow-red-900/30"
            : "bg-secondary text-secondary-foreground border-border hover:brightness-110"
        } ${isDisabled ? "opacity-60 cursor-not-allowed" : ""}`}
      >
        <Mic size={18} />
      </button>
    </div>
  );
}
