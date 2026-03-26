import type { CatInBagUpdate, CommonEditorProps } from "./types";

interface Props extends CommonEditorProps {
  updateCatInBag: CatInBagUpdate;
}

export function CatInBagEditor({
  t,
  pkg,
  updateCatInBag,
  renderMediaEditor,
}: Props) {
  return (
    <div className="space-y-4">
      {pkg.catInBagQuestions.map((q, idx) => (
        <div
          key={idx}
          className="border-2 border-border rounded-lg p-4 bg-card"
        >
          <div className="text-sm font-bold text-primary mb-3">
            Question {idx + 1}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
            <div>
              <label className="block text-xs font-medium mb-1">
                {t("topic_name_en")}
              </label>
              <input
                type="text"
                value={q.topic ?? ""}
                onChange={(e) => updateCatInBag(idx, { topic: e.target.value })}
                className="w-full px-3 py-2 rounded bg-background border border-input text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">
                {t("topic_name_ru")}
              </label>
              <input
                type="text"
                value={q.topicRu ?? ""}
                onChange={(e) =>
                  updateCatInBag(idx, { topicRu: e.target.value })
                }
                className="w-full px-3 py-2 rounded bg-background border border-input text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
            <div>
              <label className="block text-xs font-medium mb-1">
                {t("question_text_en")}
              </label>
              <input
                type="text"
                value={q.text}
                onChange={(e) => updateCatInBag(idx, { text: e.target.value })}
                className="w-full px-3 py-2 rounded bg-background border border-input text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">
                {t("question_text_ru")}
              </label>
              <input
                type="text"
                value={q.textRu}
                onChange={(e) =>
                  updateCatInBag(idx, { textRu: e.target.value })
                }
                className="w-full px-3 py-2 rounded bg-background border border-input text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium mb-1">
                {t("answer_en")}
              </label>
              <input
                type="text"
                value={q.answer}
                onChange={(e) =>
                  updateCatInBag(idx, { answer: e.target.value })
                }
                className="w-full px-3 py-2 rounded bg-background border border-input text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">
                {t("answer_ru")}
              </label>
              <input
                type="text"
                value={q.answerRu}
                onChange={(e) =>
                  updateCatInBag(idx, { answerRu: e.target.value })
                }
                className="w-full px-3 py-2 rounded bg-background border border-input text-sm"
              />
            </div>
          </div>
          {renderMediaEditor(q, (updates) => updateCatInBag(idx, updates))}
        </div>
      ))}
    </div>
  );
}
