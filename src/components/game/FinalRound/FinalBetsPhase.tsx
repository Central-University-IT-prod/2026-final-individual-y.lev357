import { motion } from "framer-motion";
import type { FinalBetsPhaseProps } from "./types";

export function FinalBetsPhase({
  fr,
  currentPlayerIdx,
  currentPlayer,
  betInput,
  setBetInput,
  dispatch,
  resetBetInput,
  t,
}: FinalBetsPhaseProps) {
  return (
    <motion.div
      key={`bet-${fr.currentPlayerIdx}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="text-center space-y-4"
    >
      <p className="text-muted-foreground">{t(($) => $["others_look_away"])}</p>
      <p
        className={`font-display text-2xl player-${currentPlayerIdx + 1}-color`}
      >
        {t(($) => $["place_secret_bet"], { name: currentPlayer.name })}
      </p>
      <p className="text-sm text-muted-foreground">
        {t(($) => $["current_score"], { score: currentPlayer.score })}
      </p>
      <div className="flex items-center gap-3 justify-center">
        <input
          type="range"
          min={1}
          max={currentPlayer.score}
          value={Math.min(betInput, currentPlayer.score)}
          onChange={(e) => setBetInput(Number(e.target.value))}
          className="w-48 accent-primary"
        />
        <input
          type="number"
          min={1}
          max={currentPlayer.score}
          value={betInput}
          onChange={(e) =>
            setBetInput(
              Math.max(
                1,
                Math.min(currentPlayer.score, Number(e.target.value) || 1),
              ),
            )
          }
          data-testid="bet-input"
          className="w-24 bg-muted text-foreground text-center px-2 py-2 rounded border border-border text-lg font-bold"
        />
      </div>
      <button
        onClick={() => {
          dispatch({
            type: "FINAL_PLACE_BET",
            amount: Math.min(betInput, currentPlayer.score),
          });
          resetBetInput();
        }}
        className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-display hover:brightness-110"
      >
        {t(($) => $["confirm_bet"])}
      </button>
    </motion.div>
  );
}
