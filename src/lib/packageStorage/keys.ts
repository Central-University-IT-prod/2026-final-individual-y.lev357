import type { QuestionPackage } from "./types";

export const PACKAGES_KEY = "quiz-show-packages";
export const ACTIVE_PACKAGE_KEY = "quiz-show-active-package";

export function persistPackages(packages: QuestionPackage[]) {
  localStorage.setItem(PACKAGES_KEY, JSON.stringify(packages));
}
