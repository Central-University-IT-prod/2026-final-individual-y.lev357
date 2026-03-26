import type { MatchRecord } from "@/types/game";
import type { PlayerAgg } from "./types";

export function buildAggregates(history: MatchRecord[]): PlayerAgg[] {
  const map: Record<string, PlayerAgg> = {};
  for (const match of history) {
    for (const p of match.players) {
      if (!map[p.name]) {
        map[p.name] = {
          name: p.name,
          played: 0,
          wins: 0,
          totalScore: 0,
          bestScore: 0,
        };
      }
      const agg = map[p.name];
      agg.played++;
      agg.totalScore += p.score;
      if (p.score > agg.bestScore) agg.bestScore = p.score;
      if (p.name === match.winner) agg.wins++;
    }
  }
  return Object.values(map).sort(
    (a, b) => b.wins - a.wins || b.totalScore - a.totalScore,
  );
}
