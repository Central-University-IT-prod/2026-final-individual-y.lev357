function normalizeAnswer(s: string): string {
  // Normalize by lowering case, trimming, and removing punctuation (any non-word, non-space character)
  // We use \p{L} to match any letter in any language if supported,
  // but for simplicity and compatibility, we'll just remove punctuation and symbols.
  return s
    .toLowerCase()
    .trim()
    .replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, "")
    .replace(/\s+/g, " ");
}

function levenshtein(a: string, b: string): number {
  const tmp = [];
  for (let i = 0; i <= a.length; i++) tmp[i] = [i];
  for (let j = 0; j <= b.length; j++) tmp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      tmp[i][j] = Math.min(
        tmp[i - 1][j] + 1,
        tmp[i][j - 1] + 1,
        tmp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
  }
  return tmp[a.length][b.length];
}

interface CheckResult {
  correct: boolean;
  isExact: boolean;
  matchedAnswer?: string;
}

function success(originalCorrect: string, isExact: boolean): CheckResult {
  return { correct: true, isExact, matchedAnswer: originalCorrect };
}

function tryExactMatch(
  submittedNormalized: string,
  originalCorrect: string,
): CheckResult | null {
  const correctNormalized = normalizeAnswer(originalCorrect);
  if (correctNormalized && submittedNormalized === correctNormalized) {
    return success(originalCorrect, true);
  }
  return null;
}

function tryNumericMatch(
  submittedNormalized: string,
  correctNormalized: string,
  originalCorrect: string,
): CheckResult | null {
  const digitsS = submittedNormalized.replace(/\D/g, "");
  const digitsC = correctNormalized.replace(/\D/g, "");
  if (digitsC.length === 0) return null;
  if (
    digitsS === digitsC &&
    (correctNormalized.includes(submittedNormalized) ||
      submittedNormalized.includes(correctNormalized))
  ) {
    return success(originalCorrect, false);
  }
  return { correct: false, isExact: false };
}

function trySubstringMatch(
  submittedNormalized: string,
  correctNormalized: string,
  originalCorrect: string,
): CheckResult | null {
  if (
    submittedNormalized.length >= 3 &&
    (correctNormalized.includes(submittedNormalized) ||
      submittedNormalized.includes(correctNormalized))
  ) {
    const longer = Math.max(
      submittedNormalized.length,
      correctNormalized.length,
    );
    const shorter = Math.min(
      submittedNormalized.length,
      correctNormalized.length,
    );
    if (shorter >= longer * 0.5) {
      return success(originalCorrect, false);
    }
  }
  return null;
}

function tryLevenshteinMatch(
  submittedNormalized: string,
  correctNormalized: string,
  originalCorrect: string,
): CheckResult | null {
  if (correctNormalized.length <= 2) return null;
  const dist = levenshtein(submittedNormalized, correctNormalized);
  const allowedDist = Math.max(1, Math.floor(correctNormalized.length / 5));
  if (dist <= allowedDist) {
    return success(originalCorrect, false);
  }
  return null;
}

function tryFuzzyMatch(
  submittedNormalized: string,
  originalCorrect: string,
): CheckResult | null {
  const correctNormalized = normalizeAnswer(originalCorrect);
  if (!correctNormalized) return null;

  const numericMatch = tryNumericMatch(
    submittedNormalized,
    correctNormalized,
    originalCorrect,
  );
  if (numericMatch) return numericMatch.correct ? numericMatch : null;

  return (
    trySubstringMatch(
      submittedNormalized,
      correctNormalized,
      originalCorrect,
    ) ||
    tryLevenshteinMatch(submittedNormalized, correctNormalized, originalCorrect)
  );
}

export function checkAnswer(
  submitted: string,
  correctOptions: string | string[],
): CheckResult {
  const options = Array.isArray(correctOptions)
    ? correctOptions
    : [correctOptions];
  const submittedNormalized = normalizeAnswer(submitted);
  if (!submittedNormalized) return { correct: false, isExact: false };

  // 1. Try exact matches first for all options
  for (const originalCorrect of options) {
    const exact = tryExactMatch(submittedNormalized, originalCorrect);
    if (exact) return exact;
  }

  // 2. Try fuzzy matches
  for (const originalCorrect of options) {
    const fuzzy = tryFuzzyMatch(submittedNormalized, originalCorrect);
    if (fuzzy) return fuzzy;
  }

  return { correct: false, isExact: false };
}
