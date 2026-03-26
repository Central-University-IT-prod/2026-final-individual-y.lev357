import { motion } from "framer-motion";
import type { CatShowTopicPhaseProps } from "./types";

export function CatShowTopicPhase({
  cs,
  players,
  topic,
  dispatch,
  t,
}: CatShowTopicPhaseProps) {
  return (
    <motion.div
      key="topic"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="text-center space-y-4"
    >
      <p className="text-foreground text-xl">
        {t(($) => $["passed_to_n"], {
          name: players[cs.selectedPlayer!].name,
        })}
      </p>
      <div className="bg-card rounded-xl p-6 border border-border">
        <p className="text-sm text-muted-foreground">
          {t(($) => $["topic_label"])}
        </p>
        <p className="text-2xl font-display text-gold">{topic}</p>
      </div>
      <button
        onClick={() => dispatch({ type: "CAT_SHOW_TOPIC" })}
        className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-display hover:brightness-110 transition-all"
      >
        {t(($) => $["cat_begin_betting"])}
      </button>
    </motion.div>
  );
}
