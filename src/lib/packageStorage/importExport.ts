import { validatePackage } from "./validators";
import type { QuestionPackage, Question, ValidationError } from "./types";
import { generateId, getAllPackages, savePackage } from "./storage";

export function importPackageFromJSON(jsonString: string): {
  success: boolean;
  package?: QuestionPackage;
  errors?: ValidationError[];
} {
  try {
    const data = JSON.parse(jsonString);
    const validation = validatePackage(data);

    if (!validation.valid) {
      return { success: false, errors: validation.errors };
    }

    const newPackage: QuestionPackage = {
      ...data,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    savePackage(newPackage);
    return { success: true, package: newPackage };
  } catch (error) {
    return {
      success: false,
      errors: [
        {
          field: "json",
          message: "Invalid JSON format: " + (error as Error).message,
        },
      ],
    };
  }
}

export function exportPackageToJSON(id: string): string | null {
  const packages = getAllPackages();
  const pkg = packages.find((p) => p.id === id);
  if (!pkg) return null;

  const exportData = {
    name: pkg.name,
    version: pkg.version,
    round1Topics: pkg.round1Topics,
    round2Topics: pkg.round2Topics,
    catInBagQuestions: pkg.catInBagQuestions,
    finalRound: pkg.finalRound,
  };

  return JSON.stringify(exportData, null, 2);
}

export function createEmptyPackage(name: string): QuestionPackage {
  const emptyQuestion = (): Question => ({
    text: "",
    answer: "",
    textRu: "",
    answerRu: "",
  });

  const emptyPackage: QuestionPackage = {
    id: generateId(),
    name,
    version: "1.0.0",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    round1Topics: Array(6)
      .fill(null)
      .map((_, i) => ({
        name: `Topic ${i + 1}`,
        nameRu: `Тема ${i + 1}`,
        questions: Array(5).fill(null).map(emptyQuestion),
      })),
    round2Topics: Array(6)
      .fill(null)
      .map((_, i) => ({
        name: `Topic ${i + 1}`,
        nameRu: `Тема ${i + 1}`,
        questions: Array(5).fill(null).map(emptyQuestion),
      })),
    catInBagQuestions: Array(4)
      .fill(null)
      .map(() => ({ topic: "", topicRu: "", ...emptyQuestion() })),
    finalRound: { topic: "", topicRu: "", question: emptyQuestion() },
  };

  return savePackage(emptyPackage);
}
