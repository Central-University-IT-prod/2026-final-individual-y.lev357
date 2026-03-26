import type { ValidationError, JsonRecord } from "../types";
import { validateRoundTopics } from "./topic";
import { validateCatInBagQuestionsField } from "./catInBag";
import { validateFinalRound } from "./finalRound";

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export function validatePackage(data: unknown): {
  valid: boolean;
  errors: ValidationError[];
} {
  const errors: ValidationError[] = [];
  const dataRecord = isRecord(data) ? data : null;

  if (!dataRecord) {
    return {
      valid: false,
      errors: [{ field: "package", message: "Package must be an object" }],
    };
  }

  if (!isNonEmptyString(dataRecord.name)) {
    errors.push({ field: "name", message: "Package name is required" });
  }

  if (!isNonEmptyString(dataRecord.version)) {
    errors.push({ field: "version", message: "Package version is required" });
  }

  validateRoundTopics(dataRecord.round1Topics, "round1Topics", 6, errors);
  validateRoundTopics(dataRecord.round2Topics, "round2Topics", 6, errors);
  validateCatInBagQuestionsField(dataRecord.catInBagQuestions, errors);

  if (!dataRecord.finalRound) {
    errors.push({ field: "finalRound", message: "Final round is required" });
  } else {
    validateFinalRound(dataRecord.finalRound, "finalRound", errors);
  }

  return { valid: errors.length === 0, errors };
}
