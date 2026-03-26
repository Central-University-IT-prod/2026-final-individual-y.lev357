import { motion } from "framer-motion";
import { FinalRevealPlayerRow } from "./FinalRevealPlayerRow";
import type { FinalRevealPhaseProps } from "./types";

export function FinalRevealPhase({
  fr,
  players,
  dispatch,
  t,
}: FinalRevealPhaseProps) {
  const correctAnswerText =
    fr.question.answer === fr.question.answerRu
      ? fr.question.answer
      : `${fr.question.answer} / ${fr.question.answerRu}`;

  return (
    <motion.div
      key="reveal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="bg-card rounded-xl p-6 border border-border text-center">
        <p className="text-sm text-muted-foreground mb-2">
          {t(($) => $["correct_answer"])}
        </p>
        <p className="text-2xl font-display text-gold">{correctAnswerText}</p>
      </div>
      <div className="space-y-3">
        {fr.eligiblePlayers.map((pi) => (
          <FinalRevealPlayerRow
            key={pi}
            playerIndex={pi}
            playerName={players[pi].name}
            playerAnswer={fr.answers[pi] || ""}
            answerEn={fr.question.answer}
            answerRu={fr.question.answerRu}
            bet={fr.bets[pi] || 0}
            t={t}
          />
        ))}
      </div>
      <div className="text-center">
        <button
          onClick={() => dispatch({ type: "FINAL_REVEAL" })}
          className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-display text-xl hover:brightness-110 glow-gold"
        >
          {t(($) => $["see_results"])}
        </button>
      </div>
    </motion.div>
  );
}
