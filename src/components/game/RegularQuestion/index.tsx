import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { appendWithSpace } from "@/lib/appendWithSpace";
import PlayerPanel from "../PlayerPanel";
import TimerBar from "../TimerBar";
import { ReadingPhase } from "./ReadingPhase";
import { AnsweringPhase } from "./AnsweringPhase";
import { FeedbackPhase } from "./FeedbackPhase";
import { QuestionCard } from "./QuestionCard";
import { QuestionHeader } from "./QuestionHeader";
import { getBuzzablePlayerIndexes, getCombinedAnswer } from "./helpers";
import { useQuestionEffects } from "./useQuestionEffects";
import type { RegularQuestionProps } from "./types";

export default function RegularQuestion({
  state,
  dispatch,
}: RegularQuestionProps) {
  const qs = state.questionState!;
  const board = state.boards[state.currentRound - 1];
  const cell = board[qs.row][qs.col];
  const topic =
    state.language === "ru"
      ? state.topicsRu[state.currentRound - 1][qs.row]
      : state.topics[state.currentRound - 1][qs.row];
  const [answer, setAnswer] = useState("");
  const [isOnboardingPaused, setIsOnboardingPaused] = useState(false);
  const [hasSpoken, setHasSpoken] = useState(false);
  const { t } = useTranslation(undefined, { lng: state.language });

  useQuestionEffects({
    state,
    qs,
    hasSpoken,
    setHasSpoken,
    setIsOnboardingPaused,
    dispatch,
  });

  const handleSubmit = useCallback(() => {
    dispatch({ type: "SUBMIT_ANSWER", answer });
    setAnswer("");
  }, [answer, dispatch]);

  const handlePlayerTapToBuzz = useCallback(
    (playerIndex: number) => {
      if (qs.subPhase !== "reading" || qs.attemptsUsed.includes(playerIndex))
        return;
      dispatch({ type: "BUZZ_IN", playerIndex });
    },
    [dispatch, qs.attemptsUsed, qs.subPhase],
  );

  const qText =
    state.language === "ru" ? cell.question.textRu : cell.question.text;
  const qAns =
    state.language === "ru" ? cell.question.answerRu : cell.question.answer;

  return (
    <div className="min-h-screen game-gradient flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-6">
        <QuestionHeader topic={topic} value={cell.value} t={t} />
        <QuestionCard
          state={state}
          qText={qText}
          qAns={qAns}
          media={cell.question.media}
          t={t}
        />

        {qs.subPhase === "reading" && qs.timerEndTime && (
          <div data-tour="question-timer">
            <TimerBar
              endTime={qs.timerEndTime}
              onExpired={() => dispatch({ type: "TIMER_EXPIRED" })}
              label={t(($) => $["time_remaining"])}
              paused={isOnboardingPaused}
            />
          </div>
        )}

        <AnimatePresence mode="wait">
          {qs.subPhase === "reading" && (
            <ReadingPhase state={state} qs={qs} t={t} />
          )}
          {qs.subPhase === "answering" && (
            <AnsweringPhase
              state={state}
              qs={qs}
              t={t}
              answer={answer}
              setAnswer={setAnswer}
              handleSubmit={handleSubmit}
              handleTranscript={(transcript) =>
                setAnswer((prev) => appendWithSpace(prev, transcript))
              }
            />
          )}
          {qs.subPhase === "feedback" && (
            <FeedbackPhase
              qs={qs}
              t={t}
              value={cell.value}
              answerLabel={getCombinedAnswer(
                cell.question.answer,
                cell.question.answerRu,
              )}
              onContinue={() => dispatch({ type: "RETURN_TO_BOARD" })}
            />
          )}
        </AnimatePresence>

        <div data-tour="question-players">
          <PlayerPanel
            players={state.players}
            currentSelector={state.currentSelector}
            activePlayer={qs.buzzedPlayer}
            devMode={state.devMode}
            onScoreChange={(idx, score) =>
              dispatch({ type: "SET_PLAYER_SCORE", playerIndex: idx, score })
            }
            language={state.language}
            onPlayerClick={handlePlayerTapToBuzz}
            clickablePlayerIndexes={getBuzzablePlayerIndexes(state, qs)}
          />
        </div>
      </div>
    </div>
  );
}
