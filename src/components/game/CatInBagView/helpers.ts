export function getAnswerLabel(answer: string, answerRu: string): string {
  return answer === answerRu ? answer : `${answer} / ${answerRu}`;
}
