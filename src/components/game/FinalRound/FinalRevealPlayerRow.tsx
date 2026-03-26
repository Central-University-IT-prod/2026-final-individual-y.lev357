import { checkAnswer } from "@/lib/answerCheck";
import type { FinalRevealPlayerRowProps } from "./types";

export function FinalRevealPlayerRow({
  playerIndex,
  playerName,
  playerAnswer,
  answerEn,
  answerRu,
  bet,
  t,
}: FinalRevealPlayerRowProps) {
  const result = checkAnswer(playerAnswer, [answerEn, answerRu]);
  const borderClass = result.correct
    ? "border-green-500"
    : "border-destructive";
  const scoreClass = result.correct ? "text-green-400" : "text-destructive";
  const scoreText = result.correct ? `+${bet}` : `-${bet}`;
  const revealAnswer = answerEn === answerRu ? answerEn : result.matchedAnswer;

  return (
    <div className={`rounded-lg p-4 border-2 bg-card ${borderClass}`}>
      <div className="flex justify-between items-center">
        <span className={`font-display player-${playerIndex + 1}-color`}>
          {playerName}
        </span>
        <span className={scoreClass}>{scoreText}</span>
      </div>
      <p className="text-sm text-muted-foreground mt-1">
        {playerAnswer || "---"}
      </p>
      {result.correct && !result.isExact && result.matchedAnswer && (
        <p className="text-xs text-gold mt-1">
          {t(($) => $["correct_answer"])}: {revealAnswer}
        </p>
      )}
    </div>
  );
}
