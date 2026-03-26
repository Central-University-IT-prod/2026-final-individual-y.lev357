import { motion } from "framer-motion";
import { Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import QuestionMedia from "../QuestionMedia";
import type { GameState } from "@/types/game";
import type { TFunction } from "./types";

interface QuestionCardProps {
  state: GameState;
  qText: string;
  qAns: string;
  media: GameState["boards"][number][number][number]["question"]["media"];
  t: TFunction;
}

export function QuestionCard({
  state,
  qText,
  qAns,
  media,
  t,
}: QuestionCardProps) {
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

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      data-tour="question-card"
      className="bg-card rounded-xl p-8 border border-border text-center"
    >
      <p className="text-2xl font-display text-foreground leading-relaxed">
        {qText}
      </p>
      <QuestionMedia media={media} questionText={qText} />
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
    </motion.div>
  );
}
