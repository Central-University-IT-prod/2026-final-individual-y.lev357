import type { SummaryCardsProps } from "./types";

export function SummaryCards({ totalGames, topPlayer, t }: SummaryCardsProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="bg-card rounded-xl p-4 border border-border text-center">
        <p className="text-sm text-muted-foreground">
          {t(($) => $["total_games"])}
        </p>
        <p className="text-3xl font-bold text-gold">{totalGames}</p>
      </div>
      {topPlayer && (
        <div className="bg-card rounded-xl p-4 border border-border text-center">
          <p className="text-sm text-muted-foreground">
            🏆 {t(($) => $["games_won"])}
          </p>
          <p className="text-2xl font-bold text-foreground">{topPlayer.name}</p>
          <p className="text-gold font-bold">{topPlayer.wins}</p>
        </div>
      )}
    </div>
  );
}
