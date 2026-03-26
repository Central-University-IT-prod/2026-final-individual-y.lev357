import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { voiceoverManager } from "@/lib/voiceoverManager";
import { appendWithSpace } from "@/lib/appendWithSpace";
import PlayerPanel from "../PlayerPanel";
import { AuctionBiddingPhase } from "./AuctionBiddingPhase";
import { AuctionAnsweringPhase } from "./AuctionAnsweringPhase";
import { AuctionFeedbackPhase } from "./AuctionFeedbackPhase";
import type { AuctionViewProps } from "./types";

export default function AuctionView({ state, dispatch }: AuctionViewProps) {
  const as2 = state.auctionState!;
  const board = state.boards[state.currentRound - 1];
  const cell = board[as2.row][as2.col];
  const [bidAmount, setBidAmount] = useState(as2.highestBid + 100);
  const [answer, setAnswer] = useState("");
  const { t } = useTranslation(undefined, { lng: state.language });

  const currentPlayer = state.players[as2.currentBidder];
  const canBid =
    !as2.passedPlayers.includes(as2.currentBidder) &&
    as2.currentBidder !== as2.highestBidder;
  const mustAllIn =
    as2.allInPlayers.length > 0 &&
    !as2.allInPlayers.includes(as2.currentBidder);
  const playerScore = currentPlayer.score;
  const minBid = as2.highestBid + 1;

  const handleSubmit = useCallback(() => {
    dispatch({ type: "SUBMIT_ANSWER", answer });
    setAnswer("");
  }, [answer, dispatch]);

  const handleTranscript = useCallback((transcript: string) => {
    setAnswer((prev) => appendWithSpace(prev, transcript));
  }, []);

  const qText =
    state.language === "ru" ? cell.question.textRu : cell.question.text;
  const qAns =
    state.language === "ru" ? cell.question.answerRu : cell.question.answer;
  const answerLabel =
    cell.question.answer === cell.question.answerRu
      ? cell.question.answer
      : `${cell.question.answer} / ${cell.question.answerRu}`;

  const [hasSpoken, setHasSpoken] = useState(false);
  useEffect(() => {
    if (as2.subPhase === "answering" && !hasSpoken) {
      voiceoverManager.speak(qText, state.language);
      setHasSpoken(true);
    }
    return () => {
      voiceoverManager.stop();
    };
  }, [as2.subPhase, hasSpoken, qText, state.language]);

  return (
    <div className="min-h-screen game-gradient flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-6">
        <motion.div
          initial={{ opacity: 0, scale: 1.2 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center relative"
        >
          <span className="text-5xl">🔨</span>
          <h2 className="font-display text-3xl text-gold text-shadow-glow mt-2">
            {t(($) => $["auction"])}
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          {as2.subPhase === "bidding" && (
            <AuctionBiddingPhase
              as2={as2}
              players={state.players}
              currentPlayer={currentPlayer}
              canBid={canBid}
              mustAllIn={mustAllIn}
              playerScore={playerScore}
              minBid={minBid}
              bidAmount={bidAmount}
              setBidAmount={setBidAmount}
              dispatch={dispatch}
              t={t}
            />
          )}
          {as2.subPhase === "answering" && (
            <AuctionAnsweringPhase
              as2={as2}
              state={state}
              qText={qText}
              qAns={qAns}
              answer={answer}
              setAnswer={setAnswer}
              handleSubmit={handleSubmit}
              handleTranscript={handleTranscript}
              t={t}
            />
          )}
          {as2.subPhase === "feedback" && (
            <AuctionFeedbackPhase
              as2={as2}
              answerLabel={answerLabel}
              dispatch={dispatch}
              t={t}
            />
          )}
        </AnimatePresence>

        <PlayerPanel
          players={state.players}
          currentSelector={state.currentSelector}
          activePlayer={
            as2.subPhase === "answering" ? as2.highestBidder : as2.currentBidder
          }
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
