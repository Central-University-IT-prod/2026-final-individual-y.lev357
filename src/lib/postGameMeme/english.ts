import type { Player, PlayerMemeStats } from "@/types/game";

function appendEnWinnerPart(
  parts: string[],
  player: Player,
  rank: number,
  currentIdx: number,
  winnerIdx: number,
) {
  if (rank === 1 || currentIdx === winnerIdx) {
    parts.push(`walked off with the crown and ${player.score} pts`);
  }
}

function appendEnRiskAndMistakes(
  parts: string[],
  stats: PlayerMemeStats,
  currentIdx: number,
  mostWrongIdx: number,
  riskIdx: number,
) {
  if (currentIdx === mostWrongIdx && stats.incorrectAnswers > 0) {
    parts.push(`turned ${stats.incorrectAnswers} misses into premium comedy`);
  }
  if (currentIdx === riskIdx && stats.riskyBets > 0) {
    parts.push(
      `pressed the red button ${stats.riskyBets} time${stats.riskyBets > 1 ? "s" : ""}`,
    );
  }
}

function appendEnComebackAndSuccess(
  parts: string[],
  stats: PlayerMemeStats,
  currentIdx: number,
  surpriseIdx: number,
) {
  if (currentIdx === surpriseIdx && stats.underdogCorrects > 0) {
    parts.push(
      `delivered ${stats.underdogCorrects} underdog plot twist${stats.underdogCorrects > 1 ? "s" : ""}`,
    );
  }
  if (stats.successfulRisks > 0) {
    parts.push(
      `hit ${stats.successfulRisks} high-risk jackpot${stats.successfulRisks > 1 ? "s" : ""}`,
    );
  }
}

function getEnFallback(rank: number): string {
  if (rank === 2) return "finished one dramatic montage away from first place";
  if (rank === 3)
    return "kept the scoreboard and the audience emotionally unstable";
  return "showed up with main-character confidence and zero fear";
}

export function formatPlayerLineEn(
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
  appendEnWinnerPart(parts, player, rank, currentIdx, winnerIdx);
  appendEnRiskAndMistakes(parts, stats, currentIdx, mostWrongIdx, riskIdx);
  appendEnComebackAndSuccess(parts, stats, currentIdx, surpriseIdx);
  return parts.length === 0 ? getEnFallback(rank) : parts.join(" • ");
}
