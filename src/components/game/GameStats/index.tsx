import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { getHistory, clearHistory } from "@/lib/statsStorage";
import type { MatchRecord } from "@/types/game";
import { buildAggregates } from "./aggregates";
import { SummaryCards } from "./SummaryCards";
import { LeaderboardTable } from "./LeaderboardTable";
import { MatchHistory } from "./MatchHistory";
import type { GameStatsProps } from "./types";

export default function GameStats({ language }: GameStatsProps) {
  const { t } = useTranslation(undefined, { lng: language });
  const [history, setHistory] = useState<MatchRecord[]>(() => getHistory());
  const [confirmClear, setConfirmClear] = useState(false);

  const aggregates = useMemo(() => buildAggregates(history), [history]);

  const handleClear = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    clearHistory();
    setHistory([]);
    setConfirmClear(false);
  };

  return (
    <div className="min-h-screen game-gradient flex flex-col items-center p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl space-y-6"
      >
        <div className="flex items-center justify-center">
          <h1 className="font-display text-2xl text-gold text-shadow-glow">
            {t(($) => $["statistics"])}
          </h1>
        </div>

        {history.length === 0 ? (
          <div className="text-center text-muted-foreground text-lg py-16">
            {t(($) => $["no_stats"])}
          </div>
        ) : (
          <>
            <SummaryCards
              totalGames={history.length}
              topPlayer={aggregates[0]}
              t={t}
            />
            <LeaderboardTable aggregates={aggregates} t={t} />
            <MatchHistory history={history} language={language} t={t} />
            <button
              onClick={handleClear}
              className={`w-full py-3 rounded-lg font-display transition-all border ${
                confirmClear
                  ? "bg-destructive text-destructive-foreground border-destructive"
                  : "bg-secondary text-muted-foreground border-border hover:text-foreground"
              }`}
            >
              {confirmClear
                ? t(($) => $["clear_stats_confirm"])
                : t(($) => $["clear_stats"])}
            </button>
          </>
        )}
      </motion.div>
    </div>
  );
}
