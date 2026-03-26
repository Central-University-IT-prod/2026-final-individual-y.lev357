import type { Player, PlayerMemeStats } from "@/types/game";
import type { CreditLine } from "./types";
import { formatPlayerLineEn } from "./english";
import { formatPlayerLineRu } from "./russian";

function idxOfMax(values: number[]): number {
  const max = Math.max(...values);
  return values.findIndex((v) => v === max);
}

export function buildPostGameCredits(
  players: Player[],
  stats: PlayerMemeStats[] | undefined,
  language: "en" | "ru",
): CreditLine[] {
  if (players.length === 0) return [];

  const normalized = players.map(
    (_, i) =>
      stats?.[i] ?? {
        correctAnswers: 0,
        incorrectAnswers: 0,
        riskyBets: 0,
        successfulRisks: 0,
        underdogCorrects: 0,
        biggestBet: 0,
      },
  );

  const ranked = [...players]
    .map((p, i) => ({ ...p, idx: i, stats: normalized[i] }))
    .sort((a, b) => b.score - a.score);

  const winnerIdx = idxOfMax(players.map((p) => p.score));
  const mostWrongIdx = idxOfMax(normalized.map((s) => s.incorrectAnswers));
  const riskIdx = idxOfMax(normalized.map((s) => s.riskyBets));
  const surpriseIdx = idxOfMax(normalized.map((s) => s.underdogCorrects));

  return ranked.map((p, i) => ({
    playerName: p.name,
    commentary:
      language === "ru"
        ? formatPlayerLineRu(
            p,
            p.stats,
            i + 1,
            p.idx,
            winnerIdx,
            mostWrongIdx,
            riskIdx,
            surpriseIdx,
          )
        : formatPlayerLineEn(
            p,
            p.stats,
            i + 1,
            p.idx,
            winnerIdx,
            mostWrongIdx,
            riskIdx,
            surpriseIdx,
          ),
  }));
}
