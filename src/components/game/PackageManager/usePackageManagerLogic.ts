import { useRef, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  createEmptyPackage,
  deletePackage,
  exportPackageToJSON,
  getActivePackage,
  getAllPackages,
  importPackageFromJSON,
  setActivePackage,
  type QuestionPackage,
} from "@/lib/packageStorage";
import { canUseClipboard, downloadJson, resetFileInput } from "./helpers";
import { handleClipboardImport, handleFileImport } from "./importHandlers";

interface Params {
  t: ReturnType<typeof import("react-i18next").useTranslation>["t"];
  onPackageChanged?: () => void;
}

export function usePackageManagerLogic({ t, onPackageChanged }: Params) {
  const { toast } = useToast();
  const [packages, setPackages] = useState<QuestionPackage[]>(getAllPackages());
  const [activeId, setActiveId] = useState<string>(
    getActivePackage()?.id || "default",
  );
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newPackageName, setNewPackageName] = useState("");
  const [importErrors, setImportErrors] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const refreshPackages = () => {
    setPackages(getAllPackages());
    setActiveId(getActivePackage()?.id || "default");
  };

  const processImportedJson = (json: string) => {
    const result = importPackageFromJSON(json);
    if (result.success) {
      toast({
        title: t(($) => $["package_imported"]),
        description: result.package?.name,
      });
      setImportErrors([]);
      refreshPackages();
      onPackageChanged?.();
      return;
    }

    const errorMsgs =
      result.errors?.map((e) => `${e.field}: ${e.message}`) || [];
    setImportErrors(errorMsgs);
    toast({
      title: t(($) => $["invalid_package"]),
      description: `${errorMsgs.length} errors found`,
      variant: "destructive",
    });
  };

  const handleSetActive = (id: string) => {
    if (!setActivePackage(id)) return;
    setActiveId(id);
    toast({
      title: t(($) => $["active_package"]),
      description: packages.find((p) => p.id === id)?.name,
    });
    onPackageChanged?.();
  };

  const handleDelete = (id: string) => {
    if (id === "default") {
      toast({
        title: t(($) => $["error"]),
        description: "Cannot delete default package",
        variant: "destructive",
      });
      return;
    }
    if (confirmDelete === id) {
      if (deletePackage(id)) {
        toast({ title: t(($) => $["package_deleted"]) });
        refreshPackages();
        onPackageChanged?.();
      }
      setConfirmDelete(null);
      return;
    }
    setConfirmDelete(id);
    setTimeout(() => setConfirmDelete(null), 3000);
  };

  const handleExport = (pkg: QuestionPackage) => {
    const json = exportPackageToJSON(pkg.id);
    if (!json) return;
    downloadJson(`${pkg.name.replace(/\s+/g, "-").toLowerCase()}.json`, json);
    toast({ title: t(($) => $["export_package"]), description: pkg.name });
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) =>
    handleFileImport(e, processImportedJson, () =>
      resetFileInput(fileInputRef.current),
    );

  const handleImportFromClipboard = () =>
    handleClipboardImport(toast, canUseClipboard, processImportedJson, {
      error: t(($) => $["error"]),
      notSupported: t(($) => $["clipboard_not_supported"]),
      empty: t(($) => $["clipboard_empty"]),
      readFailed: t(($) => $["clipboard_read_failed"]),
    });

  const handleCreatePackage = () => {
    if (!newPackageName.trim()) return;
    const newPkg = createEmptyPackage(newPackageName.trim());
    toast({ title: t(($) => $["create_package"]), description: newPkg.name });
    setNewPackageName("");
    setShowCreateDialog(false);
    refreshPackages();
  };

  return {
    packages,
    activeId,
    confirmDelete,
    showCreateDialog,
    setShowCreateDialog,
    newPackageName,
    setNewPackageName,
    importErrors,
    fileInputRef,
    handleSetActive,
    handleDelete,
    handleExport,
    handleImport,
    handleImportFromClipboard,
    handleCreatePackage,
  };
}
