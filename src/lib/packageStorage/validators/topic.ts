import type { ValidationError, JsonRecord } from "../types";
import { validateQuestion } from "./question";

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function validateTopic(
  topic: unknown,
  field: string,
  errors: ValidationError[],
): void {
  if (!isRecord(topic)) {
    errors.push({ field, message: "Topic must be an object" });
    return;
  }

  if (!isNonEmptyString(topic.name))
    errors.push({
      field: `${field}.name`,
      message: "Topic name (English) is required",
    });
  if (!isNonEmptyString(topic.nameRu))
    errors.push({
      field: `${field}.nameRu`,
      message: "Topic name (Russian) is required",
    });

  if (!Array.isArray(topic.questions)) {
    errors.push({
      field: `${field}.questions`,
      message: "Topic questions must be an array",
    });
    return;
  }

  if (topic.questions.length !== 5) {
    errors.push({
      field: `${field}.questions`,
      message: "Each topic must have exactly 5 questions",
    });
    return;
  }

  topic.questions.forEach((q, idx: number) => {
    validateQuestion(q, `${field}.questions[${idx}]`, errors);
  });
}

export function validateRoundTopics(
  value: unknown,
  field: "round1Topics" | "round2Topics",
  requiredLength: number,
  errors: ValidationError[],
): void {
  if (!Array.isArray(value)) {
    errors.push({ field, message: `${field} must be an array` });
    return;
  }

  if (value.length !== requiredLength) {
    errors.push({
      field,
      message:
        field === "round1Topics"
          ? "Round 1 must have exactly 6 topics"
          : "Round 2 must have exactly 6 topics",
    });
  }

  value.forEach((topic, idx: number) => {
    validateTopic(topic, `${field}[${idx}]`, errors);
  });
}
