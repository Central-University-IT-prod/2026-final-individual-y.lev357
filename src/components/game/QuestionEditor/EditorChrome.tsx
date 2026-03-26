import type { useQuestionEditorLogic } from "./useQuestionEditorLogic";

type Logic = ReturnType<typeof useQuestionEditorLogic>;
type Tr = (key: string) => string;

export function EditorHeader({ name, tr }: { name: string; tr: Tr }) {
  return (
    <>
      <div className="flex justify-center items-center mb-4">
        <h2 className="text-2xl font-bold text-primary">
          {tr("edit_questions")}
        </h2>
      </div>
      <div className="text-sm text-muted-foreground mb-4">
        {tr("editing")}{" "}
        <span className="font-bold text-foreground">{name}</span>
      </div>
    </>
  );
}

export function EditorFooter({ logic, tr }: { logic: Logic; tr: Tr }) {
  return (
    <div className="flex justify-between items-center border-t border-border pt-4">
      <div className="flex-1" />
      <div className="flex gap-2">
        {logic.hasChanges && (
          <button
            onClick={logic.handleDiscard}
            className="bg-destructive/10 hover:bg-destructive/20 text-destructive px-3 py-2 rounded font-medium transition-colors"
          >
            {tr("discard_changes")}
          </button>
        )}
        <button
          onClick={logic.handleSave}
          disabled={!logic.hasChanges}
          data-tour="editor-save"
          className="bg-primary hover:bg-primary/80 text-primary-foreground px-3 py-2 rounded font-medium transition-colors disabled:opacity-50"
        >
          {tr("save_changes")}
        </button>
      </div>
    </div>
  );
}
