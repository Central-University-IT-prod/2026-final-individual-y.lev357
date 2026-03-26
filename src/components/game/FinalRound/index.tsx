import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { voiceoverManager } from "@/lib/voiceoverManager";
import { appendWithSpace } from "@/lib/appendWithSpace";
import PlayerPanel from "../PlayerPanel";
import { renderFinalPhaseContent } from "./FinalPhaseContent";
import type { FinalRoundProps } from "./types";

export default function FinalRound({ state, dispatch }: FinalRoundProps) {
  const fr = state.finalRoundState!;
  const [betInput, setBetInput] = useState(1);
  const [answer, setAnswer] = useState("");
  const [hasSpoken, setHasSpoken] = useState(false);
  const { t } = useTranslation(undefined, { lng: state.language });

  const currentPlayerIdx = fr.eligiblePlayers[fr.currentPlayerIdx] ?? -1;
  const currentPlayer =
    currentPlayerIdx >= 0 ? state.players[currentPlayerIdx] : null;

  const handleSubmitAnswer = useCallback(() => {
    dispatch({ type: "FINAL_SUBMIT_ANSWER", answer });
    setAnswer("");
  }, [answer, dispatch]);

  const handleTimerExpired = useCallback(() => {
    dispatch({ type: "FINAL_SUBMIT_ANSWER", answer: "" });
  }, [dispatch]);

  const handleTranscript = useCallback((transcript: string) => {
    setAnswer((prev) => appendWithSpace(prev, transcript));
  }, []);

  const hasAnswered =
    currentPlayerIdx >= 0 && fr.answers[currentPlayerIdx] !== undefined;
  const qText = state.language === "ru" ? fr.question.textRu : fr.question.text;
  const qAns =
    state.language === "ru" ? fr.question.answerRu : fr.question.answer;

  useEffect(() => {
    if (state.phase === "finalReveal" && !hasSpoken) {
      voiceoverManager.speak(qText, state.language);
      setHasSpoken(true);
    }
    return () => voiceoverManager.stop();
  }, [state.phase, hasSpoken, qText, state.language]);

  const fTopic = state.language === "ru" ? fr.topicRu : fr.topic;
  const eligiblePlayerNames = fr.eligiblePlayers
    .map((i) => state.players[i].name)
    .join(", ");

  return (
    <div className="min-h-screen game-gradient flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center relative"
        >
          <h2 className="font-display text-4xl text-gold text-shadow-glow">
            {t(($) => $["final_round"])}
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          {renderFinalPhaseContent({
            state,
            fr,
            currentPlayerIdx,
            currentPlayer,
            hasAnswered,
            fTopic,
            qText,
            qAns,
            answer,
            setAnswer,
            handleSubmitAnswer,
            handleTimerExpired,
            handleTranscript,
            betInput,
            setBetInput,
            dispatch,
            eligiblePlayerNames,
            t,
          })}
        </AnimatePresence>

        {state.phase !== "finalReveal" && (
          <PlayerPanel
            players={state.players}
            currentSelector={state.currentSelector}
            devMode={state.devMode}
            onScoreChange={(idx, score) =>
              dispatch({ type: "SET_PLAYER_SCORE", playerIndex: idx, score })
            }
            language={state.language}
          />
        )}
      </div>
    </div>
  );
}
