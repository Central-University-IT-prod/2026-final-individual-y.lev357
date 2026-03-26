import { motion } from "framer-motion";
import type { CatPlaceBetPhaseProps } from "./types";

export function CatPlaceBetPhase({
  cs,
  players,
  minBet,
  maxBet,
  dispatch,
  t,
}: CatPlaceBetPhaseProps) {
  return (
    <motion.div
      key="bet"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="text-center space-y-4"
    >
      <p className="text-foreground text-lg">
        <span
          className={`font-display player-${(cs.selectedPlayer ?? 0) + 1}-color`}
        >
          {t(($) => $["bet_options"], {
            name: players[cs.selectedPlayer!].name,
          })}
        </span>
      </p>
      <div className="flex gap-4 justify-center">
        <button
          onClick={() => dispatch({ type: "CAT_PLACE_BET", amount: minBet })}
          className="px-8 py-4 rounded-lg bg-secondary text-foreground font-display text-2xl hover:brightness-110 transition-all border border-border"
        >
          {minBet}
        </button>
        <button
          onClick={() => dispatch({ type: "CAT_PLACE_BET", amount: maxBet })}
          className="px-8 py-4 rounded-lg bg-primary text-primary-foreground font-display text-2xl hover:brightness-110 transition-all glow-gold"
        >
          {maxBet}
        </button>
      </div>
    </motion.div>
  );
}
