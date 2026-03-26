import type { Question } from "@/lib/packageStorage";
import { MediaPreviewSection } from "./MediaPreviewSection";
import { MediaUrlInput } from "./MediaUrlInput";
import { MediaAltInput } from "./MediaAltInput";
import { MediaCaptionsInput } from "./MediaCaptionsInput";
import { getMediaUrlPlaceholder, getPreviewAltText } from "./helpers";
import type { MediaType, Translator } from "./types";

interface Props {
  question: Question;
  t: Translator;
  updateMedia: (question: Question, mediaType: MediaType) => Partial<Question>;
  onChange: (updates: Partial<Question>) => void;
}

export function MediaEditor({ question, t, updateMedia, onChange }: Props) {
  const mediaType: MediaType = question.media?.type ?? "none";
  const media = question.media;
  const mediaSrc = media?.src?.trim() ?? "";

  return (
    <div className="mt-3 border border-border/50 rounded p-3 bg-background/50 space-y-2">
      <p className="text-xs font-medium text-muted-foreground">{t("media")}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <div>
          <label className="block text-xs mb-1">{t("media_type")}</label>
          <select
            value={mediaType}
            onChange={(e) =>
              onChange(updateMedia(question, e.target.value as MediaType))
            }
            className="w-full px-2 py-1 rounded bg-background border border-input text-xs"
          >
            <option value="none">{t("media_none")}</option>
            <option value="image">{t("media_image")}</option>
            <option value="video">{t("media_video")}</option>
          </select>
        </div>
        <MediaUrlInput
          media={media}
          label={t("media_url")}
          placeholder={getMediaUrlPlaceholder(mediaType)}
          onChange={(src) => onChange({ media: { ...media!, src } })}
        />
      </div>
      <MediaAltInput
        media={media}
        show={media?.type === "image"}
        label={t("media_alt")}
        onChange={(alt) => onChange({ media: { ...media!, alt } })}
      />
      <MediaCaptionsInput
        media={media}
        show={media?.type === "video"}
        label={t("media_captions_url")}
        onChange={(captionsSrc) =>
          onChange({
            media: { ...media!, captionsSrc },
          })
        }
      />
      <MediaPreviewSection
        media={media}
        mediaSrc={mediaSrc}
        canPreview={mediaSrc.length > 0}
        previewAlt={getPreviewAltText(media?.alt, question.text)}
        previewLabel={t("media_preview")}
        removeLabel={t("remove_media")}
        onRemove={() => onChange(updateMedia(question, "none"))}
      />
    </div>
  );
}
