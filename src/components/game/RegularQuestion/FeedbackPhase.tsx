import { motion } from "framer-motion";
import type { FeedbackPhaseProps } from "./types";

export function FeedbackPhase({
  qs,
  t,
  value,
  answerLabel,
  onContinue,
}: FeedbackPhaseProps) {
  return (
    <motion.div
      key="feedback"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center space-y-4"
    >
      {qs.wasCorrect ? (
        <div>
          <p className="text-3xl font-display text-gold">
            {t(($) => $["correct_plus"], { amount: value })}
          </p>
          {!qs.isExact && qs.matchedAnswer && (
            <p className="text-muted-foreground mt-2">
              {t(($) => $["correct_spelling"])}{" "}
              <span className="text-gold font-bold">{qs.matchedAnswer}</span>
            </p>
          )}
        </div>
      ) : (
        <div>
          <p className="text-3xl font-display text-destructive">
            {t(($) => $["no_correct_answer"])}
          </p>
          <p className="text-muted-foreground mt-2">
            {t(($) => $["answer_label"])}{" "}
            <span className="text-gold font-bold">{answerLabel}</span>
          </p>
        </div>
      )}
      <button
        onClick={onContinue}
        className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-display hover:brightness-110 transition-all"
      >
        {t(($) => $["continue"])}
      </button>
    </motion.div>
  );
}
