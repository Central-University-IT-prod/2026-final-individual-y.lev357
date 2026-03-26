import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import TimerBar from "../TimerBar";
import VoiceAnswerInput from "../VoiceAnswerInput";
import QuestionMedia from "../QuestionMedia";
import type { FinalQuestionPhaseProps } from "./types";

export function FinalQuestionPhase({
  fr,
  currentPlayerIdx,
  currentPlayer,
  hasAnswered,
  topic,
  qText,
  qAns,
  answer,
  setAnswer,
  handleSubmitAnswer,
  handleTimerExpired,
  handleTranscript,
  state,
  dispatch,
  t,
}: FinalQuestionPhaseProps) {
  const answerInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (fr.subPhase === "answering") {
      answerInputRef.current?.focus();
    }
  }, [fr.subPhase, fr.currentPlayerIdx]);

  return (
    <motion.div
      key={`q-${fr.currentPlayerIdx}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-4"
    >
      {fr.subPhase === "ready" && !hasAnswered && (
        <div className="text-center space-y-4">
          <p className="text-muted-foreground">
            {t(($) => $["others_look_away"])}
          </p>
          <p
            className={`font-display text-2xl player-${currentPlayerIdx + 1}-color`}
          >
            {t(($) => $["ready_prompt"], { name: currentPlayer.name })}
          </p>
          <button
            onClick={() => dispatch({ type: "FINAL_READY" })}
            className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-display text-xl hover:brightness-110 glow-gold"
          >
            {t(($) => $["ready"])}
          </button>
        </div>
      )}

      {fr.subPhase === "ready" && hasAnswered && (
        <div className="text-center space-y-4">
          <p className="text-gold font-display text-xl">
            {t(($) => $["answer_recorded"])}
          </p>
          <button
            onClick={() => dispatch({ type: "FINAL_NEXT_PLAYER" })}
            className="bg-secondary text-secondary-foreground px-6 py-3 rounded-lg font-display hover:brightness-110"
          >
            {t(($) => $["next_player"])}
          </button>
        </div>
      )}

      {fr.subPhase === "answering" && (
        <div className="space-y-4">
          <div className="bg-card rounded-xl p-8 border border-border text-center">
            <p className="text-sm text-muted-foreground mb-2">{topic}</p>
            <p className="text-2xl font-display text-foreground">{qText}</p>
            <QuestionMedia media={fr.question.media} questionText={qText} />
            {state.devMode && (
              <p className="mt-3 text-sm text-gold opacity-70">
                {t(($) => $["answer_label"])} {qAns}
              </p>
            )}
          </div>
          <TimerBar
            endTime={fr.timerEndTime!}
            onExpired={handleTimerExpired}
            totalSeconds={60}
            label={t(($) => $["time_remaining"])}
          />
          <div className="max-w-md mx-auto space-y-2">
            <div className="flex gap-2">
              <input
                ref={answerInputRef}
                type="text"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSubmitAnswer();
                }}
                placeholder={t(($) => $["your_answer"])}
                className="w-0 truncate flex-1 bg-muted text-foreground px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary text-lg"
              />
              <VoiceAnswerInput
                language={state.language}
                onTranscript={handleTranscript}
                disabled={fr.subPhase !== "answering"}
              />
              <button
                onClick={handleSubmitAnswer}
                className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-display hover:brightness-110"
              >
                {t(($) => $["submit"])}
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
