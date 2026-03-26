import type { ValidationError, JsonRecord } from "../types";
import { validateMedia } from "./media";

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export function validateQuestion(
  q: unknown,
  field: string,
  errors: ValidationError[],
): void {
  if (!isRecord(q)) {
    errors.push({ field, message: "Question must be an object" });
    return;
  }

  if (!isNonEmptyString(q.text))
    errors.push({
      field: `${field}.text`,
      message: "Question text (English) is required",
    });
  if (!isNonEmptyString(q.answer))
    errors.push({
      field: `${field}.answer`,
      message: "Answer (English) is required",
    });
  if (!isNonEmptyString(q.textRu))
    errors.push({
      field: `${field}.textRu`,
      message: "Question text (Russian) is required",
    });
  if (!isNonEmptyString(q.answerRu))
    errors.push({
      field: `${field}.answerRu`,
      message: "Answer (Russian) is required",
    });

  if (q.media !== undefined) {
    validateMedia(q.media, `${field}.media`, errors);
  }
}
