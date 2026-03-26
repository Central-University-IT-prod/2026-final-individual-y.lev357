import {
  round1Topics,
  round2Topics,
  catInBagQuestions,
  finalRoundData,
} from "@/data/questions";
import { ACTIVE_PACKAGE_KEY, PACKAGES_KEY, persistPackages } from "./keys";
import type { QuestionPackage } from "./types";

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function getDefaultPackage(): QuestionPackage {
  return {
    id: "default",
    name: "Default Questions",
    version: "1.0.0",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    round1Topics,
    round2Topics,
    catInBagQuestions,
    finalRound: finalRoundData,
  };
}

export function getAllPackages(): QuestionPackage[] {
  const defaultPkg = getDefaultPackage();
  try {
    const data = localStorage.getItem(PACKAGES_KEY);
    if (!data) {
      persistPackages([defaultPkg]);
      return [defaultPkg];
    }
    const packages = JSON.parse(data);
    if (Array.isArray(packages) && packages.length > 0) return packages;
    persistPackages([defaultPkg]);
    return [defaultPkg];
  } catch (error) {
    console.error("Error loading packages:", error);
    persistPackages([defaultPkg]);
    return [defaultPkg];
  }
}

function getActivePackageId(): string {
  return localStorage.getItem(ACTIVE_PACKAGE_KEY) || "default";
}

export function getActivePackage(): QuestionPackage | null {
  const packages = getAllPackages();
  const activeId = getActivePackageId();
  return packages.find((p) => p.id === activeId) || packages[0] || null;
}

export function setActivePackage(id: string): boolean {
  const packages = getAllPackages();
  const packageExists = packages.some((p) => p.id === id);
  if (!packageExists) return false;
  localStorage.setItem(ACTIVE_PACKAGE_KEY, id);
  return true;
}

export function savePackage(pkg: QuestionPackage): QuestionPackage {
  const packages = getAllPackages();
  const existingIndex = packages.findIndex((p) => p.id === pkg.id);
  const updatedPkg = { ...pkg, updatedAt: new Date().toISOString() };
  if (existingIndex >= 0) packages[existingIndex] = updatedPkg;
  else packages.push(updatedPkg);
  persistPackages(packages);
  return updatedPkg;
}

export function deletePackage(id: string): boolean {
  if (id === "default") return false;
  const packages = getAllPackages();
  const filtered = packages.filter((p) => p.id !== id);
  if (filtered.length === packages.length) return false;
  persistPackages(filtered);
  if (getActivePackageId() === id) setActivePackage("default");
  return true;
}
