import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import type { Props } from "./types";
import { getPanelClass, getRootClass } from "./helpers";
import { CreatePackageDialog } from "./CreatePackageDialog";
import { ImportErrorsPanel } from "./ImportErrorsPanel";
import { PackageList } from "./PackageList";
import { usePackageManagerLogic } from "./usePackageManagerLogic";

export default function PackageManager({
  language,
  onClose,
  onPackageChanged,
  fullPage = false,
}: Props) {
  const { t } = useTranslation(undefined, { lng: language });
  const logic = usePackageManagerLogic({ t, onPackageChanged });

  return (
    <div className={getRootClass(fullPage)}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={getPanelClass(fullPage)}
      >
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={onClose}
            className="bg-secondary hover:bg-secondary/80 text-secondary-foreground px-3 py-1.5 rounded text-sm font-medium transition-colors"
          >
            {language === "ru" ? "Назад" : "Back"}
          </button>
          <h2 className="text-2xl font-bold text-primary">
            {t(($) => $["package_manager"])}
          </h2>
          <div className="w-[62px]" aria-hidden />
        </div>

        <div className="flex gap-2 mb-4">
          <button
            onClick={() => logic.fileInputRef.current?.click()}
            className="flex-1 bg-secondary hover:bg-secondary/80 text-secondary-foreground px-4 py-2 rounded font-medium transition-colors"
          >
            📥 {t(($) => $["import_package"])}
          </button>
          <button
            onClick={logic.handleImportFromClipboard}
            className="flex-1 bg-secondary hover:bg-secondary/80 text-secondary-foreground px-4 py-2 rounded font-medium transition-colors"
          >
            📋 {t(($) => $["import_from_clipboard"])}
          </button>
          <button
            onClick={() => logic.setShowCreateDialog(!logic.showCreateDialog)}
            className="flex-1 bg-primary hover:bg-primary/80 text-primary-foreground px-4 py-2 rounded font-medium transition-colors"
          >
            ➕ {t(($) => $["create_package"])}
          </button>
          <input
            ref={logic.fileInputRef}
            type="file"
            accept=".json"
            onChange={logic.handleImport}
            className="hidden"
          />
        </div>

        {logic.showCreateDialog && (
          <CreatePackageDialog
            packageNameLabel={t(($) => $["package_name"])}
            createLabel={t(($) => $["create"])}
            newPackageName={logic.newPackageName}
            setNewPackageName={logic.setNewPackageName}
            onCreate={logic.handleCreatePackage}
          />
        )}

        <ImportErrorsPanel
          title={t(($) => $["validation_errors"])}
          errors={logic.importErrors}
        />

        <PackageList
          packages={logic.packages}
          activeId={logic.activeId}
          confirmDelete={logic.confirmDelete}
          labels={{
            noPackages: t(($) => $["no_packages"]),
            activePackage: t(($) => $["active_package"]),
            created: t(($) => $["created"]),
            round1: t(($) => $["round_1"]),
            round2: t(($) => $["round_2"]),
            catInBag: t(($) => $["cat_in_bag"]),
            finalRound: t(($) => $["final_round"]),
            setActive: t(($) => $["set_active"]),
            exportPackage: t(($) => $["export_package"]),
            confirmDelete: t(($) => $["confirm_delete"]),
            delete: t(($) => $["delete"]),
          }}
          formatTopics={(count) => t(($) => $["topics"], { count })}
          formatQuestions={(count) => t(($) => $["questions"], { count })}
          onSetActive={logic.handleSetActive}
          onExport={logic.handleExport}
          onDelete={logic.handleDelete}
        />
      </motion.div>
    </div>
  );
}
