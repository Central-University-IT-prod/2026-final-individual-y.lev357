import type { MatchHistoryProps } from "./types";

export function MatchHistory({ history, language, t }: MatchHistoryProps) {
  return (
    <div className="bg-card rounded-xl border border-border p-4 space-y-3">
      <h2 className="font-display text-xl text-foreground">
        {t(($) => $["match_history"])}
      </h2>
      <div className="max-h-64 overflow-y-auto space-y-2">
        {[...history].reverse().map((m) => (
          <div
            key={m.id}
            className="rounded-lg bg-secondary/50 p-3 border border-border"
          >
            <div className="flex justify-between text-xs text-muted-foreground mb-1">
              <span>
                {new Date(m.date).toLocaleDateString(
                  language === "ru" ? "ru-RU" : "en-US",
                  {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  },
                )}
              </span>
              <span>🏆 {m.winner}</span>
            </div>
            <div className="flex gap-3 flex-wrap text-sm">
              {m.players.map((p) => (
                <span
                  key={p.name}
                  className={
                    p.name === m.winner
                      ? "text-gold font-bold"
                      : "text-foreground"
                  }
                >
                  {p.name}: {p.score}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
