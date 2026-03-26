import type { TopicUpdate, QuestionUpdate, CommonEditorProps } from "./types";

interface Props extends CommonEditorProps {
  roundNum: 1 | 2;
  updateTopic: TopicUpdate;
  updateQuestion: QuestionUpdate;
}

export function TopicEditor({
  t,
  pkg,
  roundNum,
  updateTopic,
  updateQuestion,
  renderMediaEditor,
}: Props) {
  const topics = roundNum === 1 ? pkg.round1Topics : pkg.round2Topics;
  const values =
    roundNum === 1 ? [100, 200, 300, 400, 500] : [200, 400, 600, 800, 1000];

  return (
    <div className="space-y-6">
      {topics.map((topic, topicIdx) => (
        <div
          key={topicIdx}
          className="border-2 border-border rounded-lg p-4 bg-card"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
            <div>
              <label className="block text-xs font-medium mb-1">
                {t("topic_name_en")}
              </label>
              <input
                type="text"
                value={topic.name}
                onChange={(e) =>
                  updateTopic(roundNum, topicIdx, { name: e.target.value })
                }
                className="w-full px-3 py-2 rounded bg-background border border-input text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">
                {t("topic_name_ru")}
              </label>
              <input
                type="text"
                value={topic.nameRu}
                onChange={(e) =>
                  updateTopic(roundNum, topicIdx, { nameRu: e.target.value })
                }
                className="w-full px-3 py-2 rounded bg-background border border-input text-sm"
              />
            </div>
          </div>
          <div className="space-y-3">
            {topic.questions.map((q, qIdx) => (
              <div
                key={qIdx}
                className="border border-border/50 rounded p-3 bg-muted/30"
              >
                <div className="text-xs font-bold text-primary mb-2">
                  {values[qIdx]} points
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-2">
                  <div>
                    <label className="block text-xs mb-1">
                      {t("question_text_en")}
                    </label>
                    <input
                      type="text"
                      value={q.text}
                      onChange={(e) =>
                        updateQuestion(roundNum, topicIdx, qIdx, {
                          text: e.target.value,
                        })
                      }
                      className="w-full px-2 py-1 rounded bg-background border border-input text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-1">
                      {t("question_text_ru")}
                    </label>
                    <input
                      type="text"
                      value={q.textRu}
                      onChange={(e) =>
                        updateQuestion(roundNum, topicIdx, qIdx, {
                          textRu: e.target.value,
                        })
                      }
                      className="w-full px-2 py-1 rounded bg-background border border-input text-xs"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs mb-1">
                      {t("answer_en")}
                    </label>
                    <input
                      type="text"
                      value={q.answer}
                      onChange={(e) =>
                        updateQuestion(roundNum, topicIdx, qIdx, {
                          answer: e.target.value,
                        })
                      }
                      className="w-full px-2 py-1 rounded bg-background border border-input text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-1">
                      {t("answer_ru")}
                    </label>
                    <input
                      type="text"
                      value={q.answerRu}
                      onChange={(e) =>
                        updateQuestion(roundNum, topicIdx, qIdx, {
                          answerRu: e.target.value,
                        })
                      }
                      className="w-full px-2 py-1 rounded bg-background border border-input text-xs"
                    />
                  </div>
                </div>
                {renderMediaEditor(q, (updates) =>
                  updateQuestion(roundNum, topicIdx, qIdx, updates),
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
