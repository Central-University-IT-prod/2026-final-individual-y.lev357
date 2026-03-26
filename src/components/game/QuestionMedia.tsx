import { useState } from "react";
import type { QuestionMedia as QuestionMediaType } from "@/types/game";

const EMPTY_CAPTIONS_TRACK = "data:text/vtt;charset=utf-8,WEBVTT";

interface Props {
  media?: QuestionMediaType;
  questionText: string;
}

export default function QuestionMedia({ media, questionText }: Props) {
  const [hasError, setHasError] = useState(false);

  if (!media || !media.src || hasError) {
    return hasError ? (
      <p className="mt-4 text-sm text-muted-foreground">Media failed to load</p>
    ) : null;
  }

  if (media.type === "video") {
    return (
      <video
        controls
        playsInline
        preload="metadata"
        className="mt-4 w-full max-h-[45vh] rounded-lg bg-black"
        onError={() => setHasError(true)}
      >
        <source src={media.src} />
        <track
          kind="captions"
          src={media.captionsSrc?.trim() || EMPTY_CAPTIONS_TRACK}
          srcLang="en"
          label="English captions"
          default
        />
      </video>
    );
  }

  return (
    <img
      src={media.src}
      alt={media.alt?.trim() || questionText}
      loading="lazy"
      className="mt-4 w-full max-h-[45vh] object-contain rounded-lg bg-muted/40"
      onError={() => setHasError(true)}
    />
  );
}
