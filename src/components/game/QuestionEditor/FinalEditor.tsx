import type { CommonEditorProps, FinalUpdate } from "./types";

interface Props extends CommonEditorProps {
  updateFinalRound: FinalUpdate;
}

export function FinalEditor({
  t,
  pkg,
  updateFinalRound,
  renderMediaEditor,
}: Props) {
  return (
    <div className="space-y-4">
      <div className="border-2 border-border rounded-lg p-4 bg-card">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
          <div>
            <label className="block text-xs font-medium mb-1">
              {t("topic_name_en")}
            </label>
            <input
              type="text"
              value={pkg.finalRound.topic}
              onChange={(e) => updateFinalRound({ topic: e.target.value })}
              className="w-full px-3 py-2 rounded bg-background border border-input text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">
              {t("topic_name_ru")}
            </label>
            <input
              type="text"
              value={pkg.finalRound.topicRu}
              onChange={(e) => updateFinalRound({ topicRu: e.target.value })}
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
              value={pkg.finalRound.question.text}
              onChange={(e) =>
                updateFinalRound({
                  question: {
                    ...pkg.finalRound.question,
                    text: e.target.value,
                  },
                })
              }
              className="w-full px-3 py-2 rounded bg-background border border-input text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">
              {t("question_text_ru")}
            </label>
            <input
              type="text"
              value={pkg.finalRound.question.textRu}
              onChange={(e) =>
                updateFinalRound({
                  question: {
                    ...pkg.finalRound.question,
                    textRu: e.target.value,
                  },
                })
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
              value={pkg.finalRound.question.answer}
              onChange={(e) =>
                updateFinalRound({
                  question: {
                    ...pkg.finalRound.question,
                    answer: e.target.value,
                  },
                })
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
              value={pkg.finalRound.question.answerRu}
              onChange={(e) =>
                updateFinalRound({
                  question: {
                    ...pkg.finalRound.question,
                    answerRu: e.target.value,
                  },
                })
              }
              className="w-full px-3 py-2 rounded bg-background border border-input text-sm"
            />
          </div>
        </div>
        {renderMediaEditor(pkg.finalRound.question, (updates) =>
          updateFinalRound({
            question: { ...pkg.finalRound.question, ...updates },
          }),
        )}
      </div>
    </div>
  );
}
