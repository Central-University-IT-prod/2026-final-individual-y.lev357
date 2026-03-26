import { motion } from "framer-motion";
import type { FinalTopicPhaseProps } from "./types";

export function FinalTopicPhase({
  topic,
  eligiblePlayerNames,
  dispatch,
  t,
}: FinalTopicPhaseProps) {
  return (
    <motion.div
      key="topic"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="text-center space-y-6"
    >
      <div className="bg-card rounded-xl p-8 border border-border">
        <p className="text-sm text-muted-foreground mb-2">
          {t(($) => $["topic"])}
        </p>
        <p className="text-3xl font-display text-gold">{topic}</p>
      </div>
      <div className="text-sm text-muted-foreground">
        {t(($) => $["eligible_players"])} {eligiblePlayerNames}
      </div>
      <button
        onClick={() => dispatch({ type: "START_FINAL" })}
        className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-display text-xl hover:brightness-110 glow-gold"
      >
        {t(($) => $["final_begin_betting"])}
      </button>
    </motion.div>
  );
}
