import type { ValidationError, JsonRecord } from "../types";
import { validateQuestion } from "./question";

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export function validateFinalRound(
  fr: unknown,
  field: string,
  errors: ValidationError[],
): void {
  if (!isRecord(fr)) {
    errors.push({ field, message: "Final round must be an object" });
    return;
  }

  if (!isNonEmptyString(fr.topic))
    errors.push({
      field: `${field}.topic`,
      message: "Final round topic (English) is required",
    });
  if (!isNonEmptyString(fr.topicRu))
    errors.push({
      field: `${field}.topicRu`,
      message: "Final round topic (Russian) is required",
    });

  if (!fr.question) {
    errors.push({
      field: `${field}.question`,
      message: "Final round question is required",
    });
    return;
  }

  validateQuestion(fr.question, `${field}.question`, errors);
}
