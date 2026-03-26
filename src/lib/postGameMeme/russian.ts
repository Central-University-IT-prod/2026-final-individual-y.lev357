import type { Player, PlayerMemeStats } from "@/types/game";

function ruPlural(n: number, one: string, few: string, many: string): string {
  const n10 = n % 10;
  const n100 = n % 100;
  if (n10 === 1 && n100 !== 11) return one;
  if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return few;
  return many;
}

function appendRuWinnerPart(
  parts: string[],
  player: Player,
  rank: number,
  currentIdx: number,
  winnerIdx: number,
) {
  if (rank === 1 || currentIdx === winnerIdx) {
    parts.push(
      `забрал корону и унес ${player.score} ${ruPlural(player.score, "очко", "очка", "очков")}`,
    );
  }
}

function appendRuPerformanceParts(
  parts: string[],
  stats: PlayerMemeStats,
  currentIdx: number,
  mostWrongIdx: number,
  riskIdx: number,
  surpriseIdx: number,
) {
  if (currentIdx === mostWrongIdx && stats.incorrectAnswers > 0) {
    parts.push(
      `превратил ${stats.incorrectAnswers} ${ruPlural(stats.incorrectAnswers, "промах", "промаха", "промахов")} в отдельный жанр комедии`,
    );
  }
  if (currentIdx === riskIdx && stats.riskyBets > 0) {
    parts.push(
      `${stats.riskyBets} ${ruPlural(stats.riskyBets, "раз", "раза", "раз")} нажал «Ва-банк»`,
    );
  }
  if (currentIdx === surpriseIdx && stats.underdogCorrects > 0) {
    parts.push(
      `выдал ${stats.underdogCorrects} ${ruPlural(stats.underdogCorrects, "камбэк", "камбэка", "камбэков")} андердога`,
    );
  }
  if (stats.successfulRisks > 0) {
    parts.push(
      `${stats.successfulRisks} ${ruPlural(stats.successfulRisks, "успешный риск", "успешных риска", "успешных рисков")}`,
    );
  }
}

function getRuFallback(rank: number): string {
  if (rank === 2)
    return "финишировал в одном монтажном ролике от первого места";
  if (rank === 3) return "держал таблицу и зрителей в приятном напряжении";
  return "вышел с вайбом главного героя и не дрогнул";
}

export function formatPlayerLineRu(
  player: Player,
  stats: PlayerMemeStats,
  rank: number,
  currentIdx: number,
  winnerIdx: number,
  mostWrongIdx: number,
  riskIdx: number,
  surpriseIdx: number,
): string {
  const parts: string[] = [];
  appendRuWinnerPart(parts, player, rank, currentIdx, winnerIdx);
  appendRuPerformanceParts(
    parts,
    stats,
    currentIdx,
    mostWrongIdx,
    riskIdx,
    surpriseIdx,
  );
  return parts.length === 0 ? getRuFallback(rank) : parts.join(" • ");
}
