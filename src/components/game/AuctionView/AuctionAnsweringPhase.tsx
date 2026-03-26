import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import VoiceAnswerInput from "../VoiceAnswerInput";
import QuestionMedia from "../QuestionMedia";
import type { AuctionAnsweringPhaseProps } from "./types";

export function AuctionAnsweringPhase({
  as2,
  state,
  qText,
  qAns,
  answer,
  setAnswer,
  handleSubmit,
  handleTranscript,
  t,
}: AuctionAnsweringPhaseProps) {
  const answerInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleCopyAnswer = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(qAns);
      toast({ title: t(($) => $["answer_copied"]) });
    } catch {
      toast({
        title: t(($) => $["copy_failed"]),
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    if (as2.subPhase === "answering") {
      answerInputRef.current?.focus();
    }
  }, [as2.subPhase]);

  return (
    <motion.div
      key="answering"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-4"
    >
      <div className="text-center mb-2">
        <p
          className={`font-display text-xl player-${as2.highestBidder + 1}-color`}
        >
          {t(($) => $["answers_for_pts"], {
            name: state.players[as2.highestBidder].name,
            amount: as2.highestBid,
          })}
        </p>
      </div>
      <div className="bg-card rounded-xl p-8 border border-border text-center">
        <p className="text-2xl font-display text-foreground">{qText}</p>
        <QuestionMedia
          media={
            state.boards[state.currentRound - 1][as2.row][as2.col].question
              .media
          }
          questionText={qText}
        />
        {state.devMode && (
          <div className="mt-3 flex items-center justify-center gap-1">
            <p className="text-sm text-gold opacity-70">
              {t(($) => $["answer_label"])} {qAns}
            </p>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-gold/80 hover:text-accent-foreground"
              onClick={() => void handleCopyAnswer()}
              aria-label={t(($) => $["copy_answer"])}
              title={t(($) => $["copy_answer"])}
              data-testid="dev-copy-answer"
            >
              <Copy className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
      <div className="max-w-md mx-auto space-y-2">
        <div className="flex gap-2">
          <input
            ref={answerInputRef}
            type="text"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSubmit();
            }}
            placeholder={t(($) => $["your_answer"])}
            className="w-0 truncate flex-1 bg-muted text-foreground px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary text-lg"
          />
          <VoiceAnswerInput
            language={state.language}
            onTranscript={handleTranscript}
            disabled={as2.subPhase !== "answering"}
          />
          <button
            onClick={handleSubmit}
            className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-display hover:brightness-110 transition-all"
          >
            {t(($) => $["submit"])}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
