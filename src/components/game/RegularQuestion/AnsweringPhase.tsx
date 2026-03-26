import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import VoiceAnswerInput from "../VoiceAnswerInput";
import type { AnsweringPhaseProps } from "./types";

export function AnsweringPhase({
  state,
  qs,
  t,
  answer,
  setAnswer,
  handleSubmit,
  handleTranscript,
}: AnsweringPhaseProps) {
  const answerInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (qs.subPhase === "answering") {
      answerInputRef.current?.focus();
    }
  }, [qs.subPhase, qs.buzzedPlayer]);

  if (qs.buzzedPlayer === null) return null;

  return (
    <motion.div
      key="answer"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="text-center space-y-4"
    >
      <p className={`font-display text-xl player-${qs.buzzedPlayer + 1}-color`}>
        {t(($) => $["is_answering"], {
          name: state.players[qs.buzzedPlayer].name,
        })}
      </p>
      <div className="max-w-md mx-auto space-y-2">
        <div className="flex gap-2">
          <input
            ref={answerInputRef}
            data-tour="answer-input"
            type="text"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSubmit();
            }}
            placeholder={t(($) => $["your_answer"])}
            className="w-0 truncate flex-1 bg-muted text-foreground px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary text-lg"
          />
          <VoiceAnswerInput
            language={state.language}
            onTranscript={handleTranscript}
            disabled={qs.subPhase !== "answering"}
          />
          <button
            data-tour="answer-submit"
            onClick={handleSubmit}
            className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-display hover:brightness-110 transition-all"
          >
            {t(($) => $["submit"])}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
