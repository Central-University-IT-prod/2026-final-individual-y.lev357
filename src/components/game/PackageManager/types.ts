import type { QuestionPackage } from "@/lib/packageStorage";

export interface Props {
  language: "en" | "ru";
  onClose: () => void;
  onPackageChanged?: () => void;
  fullPage?: boolean;
}

export interface PackageListProps {
  packages: QuestionPackage[];
  activeId: string;
  confirmDelete: string | null;
  labels: {
    noPackages: string;
    activePackage: string;
    created: string;
    round1: string;
    round2: string;
    catInBag: string;
    finalRound: string;
    setActive: string;
    exportPackage: string;
    confirmDelete: string;
    delete: string;
  };
  formatTopics: (count: number) => string;
  formatQuestions: (count: number) => string;
  onSetActive: (id: string) => void;
  onExport: (pkg: QuestionPackage) => void;
  onDelete: (id: string) => void;
}
