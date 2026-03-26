import { motion } from "framer-motion";
import type { AuctionFeedbackPhaseProps } from "./types";

export function AuctionFeedbackPhase({
  as2,
  answerLabel,
  dispatch,
  t,
}: AuctionFeedbackPhaseProps) {
  return (
    <motion.div
      key="feedback"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center space-y-4"
    >
      {as2.wasCorrect ? (
        <div>
          <p className="text-3xl font-display text-gold">
            {t(($) => $["correct_plus_pts"], {
              amount: as2.highestBid,
            })}
          </p>
          {!as2.isExact && as2.matchedAnswer && (
            <p className="text-muted-foreground mt-2">
              {t(($) => $["correct_spelling"])}{" "}
              <span className="text-gold font-bold">{as2.matchedAnswer}</span>
            </p>
          )}
        </div>
      ) : (
        <div>
          <p className="text-3xl font-display text-destructive">
            {t(($) => $["wrong_minus_pts"], { amount: as2.highestBid })}
          </p>
          <p className="text-muted-foreground mt-2">
            {t(($) => $["answer_label"])}{" "}
            <span className="text-gold font-bold">{answerLabel}</span>
          </p>
        </div>
      )}
      <button
        onClick={() => dispatch({ type: "RETURN_TO_BOARD" })}
        className="bg-primary text-secondary-foreground px-6 py-3 rounded-lg font-display hover:brightness-110 transition-all"
      >
        {t(($) => $["continue"])}
      </button>
    </motion.div>
  );
}
