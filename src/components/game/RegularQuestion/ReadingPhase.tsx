import { motion } from "framer-motion";
import type { ReadingPhaseProps } from "./types";

export function ReadingPhase({ state, qs, t }: ReadingPhaseProps) {
  return (
    <motion.div
      key="buzz"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="text-center space-y-2"
    >
      <p className="text-foreground font-display text-lg">
        {t(($) => $["buzz_prompt"])}
      </p>
      <div className="flex gap-3 justify-center">
        {state.players.map((p, i) => (
          <span
            key={i}
            className={`px-3 py-1 rounded text-sm font-bold ${
              qs.attemptsUsed.includes(i)
                ? "opacity-30 line-through"
                : `player-${i + 1}-color`
            }`}
          >
            {p.keyDisplay} - {p.name}
          </span>
        ))}
      </div>
      {qs.wasCorrect === false && qs.lastAnswer !== null && (
        <p className="text-destructive text-sm font-bold animate-shake">
          {t(($) => $["wrong_minus"])}
        </p>
      )}
    </motion.div>
  );
}
