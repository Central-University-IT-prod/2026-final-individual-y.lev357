import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ROUND_VALUES } from "@/data/questions";
import { voiceoverManager } from "@/lib/voiceoverManager";
import { appendWithSpace } from "@/lib/appendWithSpace";
import PlayerPanel from "../PlayerPanel";
import { getAnswerLabel } from "./helpers";
import { renderCatPhaseContent } from "./CatPhaseContent";
import type { CatInBagViewProps } from "./types";

export default function CatInBagView({ state, dispatch }: CatInBagViewProps) {
  const cs = state.catInBagState!;
  const board = state.boards[state.currentRound - 1];
  const cell = board[cs.row][cs.col];
  const [answer, setAnswer] = useState("");
  const [hasSpoken, setHasSpoken] = useState(false);
  const { t } = useTranslation(undefined, { lng: state.language });

  const values = ROUND_VALUES[state.currentRound];
  const minBet = values[0];
  const maxBet = values[values.length - 1];

  const handleSubmit = useCallback(() => {
    dispatch({ type: "SUBMIT_ANSWER", answer });
    setAnswer("");
  }, [answer, dispatch]);

  const handleTranscript = useCallback((transcript: string) => {
    setAnswer((prev) => appendWithSpace(prev, transcript));
  }, []);

  const topic =
    (state.language === "ru" ? cell.question.topicRu : cell.question.topic) ??
    "";
  const qText =
    state.language === "ru" ? cell.question.textRu : cell.question.text;
  const qAns =
    state.language === "ru" ? cell.question.answerRu : cell.question.answer;
  const answerLabel = getAnswerLabel(
    cell.question.answer,
    cell.question.answerRu,
  );

  useEffect(() => {
    if (cs.subPhase === "answering" && !hasSpoken) {
      voiceoverManager.speak(qText, state.language);
      setHasSpoken(true);
    }
    return () => voiceoverManager.stop();
  }, [cs.subPhase, hasSpoken, qText, state.language]);

  return (
    <div className="min-h-screen game-gradient flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-6">
        <motion.div
          initial={{ opacity: 0, scale: 1.2 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center relative"
        >
          <span className="text-5xl">🐱</span>
          <h2 className="font-display text-3xl text-gold text-shadow-glow mt-2">
            {t(($) => $["cat_in_bag"])}
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          {renderCatPhaseContent({
            cs,
            state,
            topic,
            qText,
            qAns,
            answer,
            setAnswer,
            minBet,
            maxBet,
            answerLabel,
            dispatch,
            handleSubmit,
            handleTranscript,
            t,
          })}
        </AnimatePresence>

        <PlayerPanel
          players={state.players}
          currentSelector={state.currentSelector}
          activePlayer={cs.selectedPlayer}
          devMode={state.devMode}
          onScoreChange={(idx, score) =>
            dispatch({ type: "SET_PLAYER_SCORE", playerIndex: idx, score })
          }
          language={state.language}
        />
      </div>
    </div>
  );
}
