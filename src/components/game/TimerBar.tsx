import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { soundManager } from "@/lib/soundManager";

interface Props {
  endTime: number;
  onExpired: () => void;
  totalSeconds?: number;
  label?: string;
  paused?: boolean;
}

export default function TimerBar({
  endTime,
  onExpired,
  totalSeconds = 30,
  label,
  paused = false,
}: Props) {
  const [timeLeft, setTimeLeft] = useState(
    Math.max(0, Math.ceil((endTime - Date.now()) / 1000)),
  );
  const hasExpired = useRef(false);
  const hasWarnedRef = useRef(false);

  useEffect(() => {
    setTimeLeft(Math.max(0, Math.ceil((endTime - Date.now()) / 1000)));
    hasExpired.current = false;
    hasWarnedRef.current = false;
  }, [endTime]);

  useEffect(() => {
    if (paused) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        const left = Math.max(0, prev - 1);

        // Play warning sound when 5 seconds remain
        if (left === 5 && !hasWarnedRef.current) {
          hasWarnedRef.current = true;
          soundManager.playTick();
        }

        // Play tick sound for last 3 seconds
        if (left <= 3 && left > 0) {
          soundManager.playTick();
        }

        if (left === 0 && !hasExpired.current) {
          hasExpired.current = true;
          onExpired();
        }

        return left;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [paused, onExpired]);

  const percentage = (timeLeft / totalSeconds) * 100;

  return (
    <div className="space-y-2">
      {label && (
        <div className="text-sm text-center text-muted-foreground">
          {label}: {timeLeft}s
        </div>
      )}
      <div className="h-3 bg-secondary rounded-full overflow-hidden">
        <motion.div
          className={`h-full ${
            timeLeft <= 5 ? "bg-destructive" : "bg-primary"
          }`}
          initial={{ width: "100%" }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </div>
  );
}
