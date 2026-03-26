import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import type { CreditLine } from "@/lib/postGameMeme";

interface Props {
  credits: CreditLine[];
  language: "en" | "ru";
  onDone: () => void;
}

export default function PostGameCredits({ credits, language, onDone }: Props) {
  const { t } = useTranslation(undefined, { lng: language });
  const [index, setIndex] = useState(0);
  const visible = useMemo(() => credits.slice(0, index + 1), [credits, index]);
  const finished = credits.length > 0 && index >= credits.length - 1;
  const progress = credits.length > 0 ? (index + 1) / credits.length : 1;

  useEffect(() => {
    if (credits.length === 0) {
      onDone();
      return;
    }
    if (index >= credits.length - 1) return;
    const timer = setTimeout(() => setIndex((i) => i + 1), 2200);
    return () => clearTimeout(timer);
  }, [credits.length, index, onDone]);

  return (
    <div className="min-h-screen game-gradient flex flex-col items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full max-w-3xl space-y-8"
      >
        <div className="text-center space-y-2">
          <h2 className="font-display text-4xl text-gold tracking-widest">
            {t(($) => $["end_credits"])}
          </h2>
          <p className="text-sm text-muted-foreground uppercase tracking-[0.2em]">
            {t(($) => $["meme_generator"])}
          </p>
          <div className="mx-auto h-1 w-56 bg-secondary rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gold"
              initial={{ width: "0%" }}
              animate={{ width: `${Math.round(progress * 100)}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        <div className="h-90 overflow-hidden rounded-xl border border-primary/40 bg-card/80 p-6">
          <motion.div
            animate={{ y: -Math.max(0, index - 2) * 92 }}
            transition={{ type: "spring", stiffness: 90, damping: 20 }}
            className="space-y-4"
          >
            {visible.map((line, i) => (
              <motion.div
                key={`${line.playerName}-${i}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: i === index ? 1 : 0.6, y: 0 }}
                className="rounded-lg border border-border bg-background/55 p-4"
              >
                <p className="font-display text-2xl text-gold">
                  {line.playerName}
                </p>
                <p className="text-sm text-foreground/90">{line.commentary}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="text-center">
          <button
            onClick={onDone}
            className="bg-secondary text-foreground px-6 py-2 rounded-lg hover:brightness-110 transition-all"
          >
            {finished ? t(($) => $["continue"]) : t(($) => $["skip_credits"])}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
