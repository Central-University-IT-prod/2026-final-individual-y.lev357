import { useEffect } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { TopicEditor } from "./TopicEditor";
import { CatInBagEditor } from "./CatInBagEditor";
import { FinalEditor } from "./FinalEditor";
import { MediaEditor } from "./MediaEditor";
import { EditorHeader, EditorFooter } from "./EditorChrome";
import {
  getEditorPanelClass,
  getEditorRootClass,
  getTabButtonClass,
} from "./helpers";
import { useQuestionEditorLogic } from "./useQuestionEditorLogic";
import type { Props, TabType } from "./types";

export default function QuestionEditor({
  language,
  onClose,
  onQuestionsChanged,
  fullPage = false,
}: Props) {
  const { t } = useTranslation(undefined, { lng: language });
  const tr = (key: string, options?: Record<string, unknown>) =>
    String(t(($) => $[key as keyof typeof $], options as never));
  const logic = useQuestionEditorLogic(tr, onQuestionsChanged);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault();
        if (logic.hasChanges) logic.handleSave();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [logic]);

  if (!logic.pkg) {
    return (
      <div
        className={
          fullPage
            ? "min-h-full game-gradient p-4 md:p-6"
            : "fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
        }
      >
        <div className="bg-card border-2 border-destructive/20 rounded-lg p-6 max-w-md">
          <p className="text-destructive">No active package found</p>
          <button
            onClick={onClose}
            className="mt-4 bg-primary hover:bg-primary/80 text-primary-foreground px-4 py-2 rounded"
          >
            {t(($) => $["close"])}
          </button>
        </div>
      </div>
    );
  }

  const tabItems: Array<{ key: TabType; label: string }> = [
    { key: "round1", label: tr("round_1") },
    { key: "round2", label: tr("round_2") },
    { key: "catInBag", label: tr("cat_in_bag") },
    { key: "final", label: tr("final_round") },
  ];

  const renderMediaEditor = (
    question: (typeof logic.pkg.round1Topics)[number]["questions"][number],
    onChange: (updates: Partial<typeof question>) => void,
  ) => (
    <MediaEditor
      question={question}
      t={tr}
      updateMedia={logic.updateMedia}
      onChange={onChange}
    />
  );

  return (
    <div className={getEditorRootClass(fullPage)}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={getEditorPanelClass(fullPage)}
      >
        <EditorHeader name={logic.pkg.name} tr={tr} />
        <div className="flex flex-wrap items-end gap-2 mb-4 border-b border-border pb-1 whitespace-nowrap">
          {tabItems.map((tab) => (
            <button
              key={tab.key}
              onClick={() => logic.setActiveTab(tab.key)}
              className={getTabButtonClass(logic.activeTab === tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex-1 mb-4">
          {logic.activeTab === "round1" && (
            <TopicEditor
              t={tr}
              pkg={logic.pkg}
              roundNum={1}
              updateTopic={logic.updateTopic}
              updateQuestion={logic.updateQuestion}
              renderMediaEditor={renderMediaEditor}
            />
          )}
          {logic.activeTab === "round2" && (
            <TopicEditor
              t={tr}
              pkg={logic.pkg}
              roundNum={2}
              updateTopic={logic.updateTopic}
              updateQuestion={logic.updateQuestion}
              renderMediaEditor={renderMediaEditor}
            />
          )}
          {logic.activeTab === "catInBag" && (
            <CatInBagEditor
              t={tr}
              pkg={logic.pkg}
              updateCatInBag={logic.updateCatInBag}
              renderMediaEditor={renderMediaEditor}
            />
          )}
          {logic.activeTab === "final" && (
            <FinalEditor
              t={tr}
              pkg={logic.pkg}
              updateFinalRound={logic.updateFinalRound}
              renderMediaEditor={renderMediaEditor}
            />
          )}
        </div>

        <EditorFooter logic={logic} tr={tr} />
      </motion.div>
    </div>
  );
}
