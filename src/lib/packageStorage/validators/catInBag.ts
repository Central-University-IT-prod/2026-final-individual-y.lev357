import type { ValidationError, JsonRecord } from "../types";
import { validateQuestion } from "./question";

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function validateCatInBagQuestion(
  q: unknown,
  field: string,
  errors: ValidationError[],
): void {
  if (!isRecord(q)) {
    errors.push({ field, message: "Cat in Bag question must be an object" });
    return;
  }

  if (!isNonEmptyString(q.topic))
    errors.push({
      field: `${field}.topic`,
      message: "Topic (English) is required",
    });
  if (!isNonEmptyString(q.topicRu))
    errors.push({
      field: `${field}.topicRu`,
      message: "Topic (Russian) is required",
    });
  validateQuestion(q, field, errors);
}

export function validateCatInBagQuestionsField(
  value: unknown,
  errors: ValidationError[],
): void {
  if (!Array.isArray(value)) {
    errors.push({
      field: "catInBagQuestions",
      message: "catInBagQuestions must be an array",
    });
    return;
  }

  if (value.length < 4) {
    errors.push({
      field: "catInBagQuestions",
      message: "Cat in Bag must have at least 4 questions",
    });
  }

  value.forEach((q, idx: number) => {
    validateCatInBagQuestion(q, `catInBagQuestions[${idx}]`, errors);
  });
}
