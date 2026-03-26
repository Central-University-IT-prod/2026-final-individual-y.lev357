import { motion } from "framer-motion";
import type { CatSelectPlayerPhaseProps } from "./types";

export function CatSelectPlayerPhase({
  cs,
  players,
  dispatch,
  t,
}: CatSelectPlayerPhaseProps) {
  return (
    <motion.div
      key="select"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="text-center space-y-4"
    >
      <p className="text-foreground text-lg">
        <span className={`font-display player-${cs.openerPlayer + 1}-color`}>
          {players[cs.openerPlayer].name}
        </span>
        , {t(($) => $["pass_to"])}
      </p>
      <div className="flex gap-3 justify-center">
        {players.map((p, i) =>
          i !== cs.openerPlayer ? (
            <button
              key={i}
              onClick={() =>
                dispatch({ type: "CAT_SELECT_PLAYER", playerIndex: i })
              }
              className={`px-6 py-3 rounded-lg border-2 player-${i + 1}-border font-display player-${i + 1}-color hover:brightness-125 transition-all bg-card`}
            >
              {p.name}
            </button>
          ) : null,
        )}
      </div>
    </motion.div>
  );
}
