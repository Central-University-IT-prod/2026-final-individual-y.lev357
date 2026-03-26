import type { TFunction } from "./types";

interface QuestionHeaderProps {
  topic: string;
  value: number;
  t: TFunction;
}

export function QuestionHeader({ topic, value, t }: QuestionHeaderProps) {
  return (
    <div className="text-center">
      <span className="text-sm text-muted-foreground font-display">
        {topic}
      </span>
      <span className="mx-2 text-muted-foreground">•</span>
      <span className="text-gold font-display text-lg">
        {value} {t(($) => $["points"])}
      </span>
    </div>
  );
}
