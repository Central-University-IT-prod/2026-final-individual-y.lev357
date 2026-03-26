import type { BoardCell } from "@/types/game";
import type { TopicData, CatInBagQuestion } from "@/lib/packageStorage";
import { ROUND_VALUES } from "@/data/questions";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function buildBoard(
  roundNum: 1 | 2,
  topicData: TopicData[],
  catBagQuestions: CatInBagQuestion[],
): { board: BoardCell[][]; topics: string[]; topicsRu: string[] } {
  const values = ROUND_VALUES[roundNum];
  const catBagStart = roundNum === 1 ? 0 : 2;
  const catBagQs = catBagQuestions.slice(catBagStart, catBagStart + 2);

  const board: BoardCell[][] = topicData.map((topic) =>
    values.map((value, valIdx) => ({
      type: "regular" as const,
      question: {
        text: topic.questions[valIdx].text,
        answer: topic.questions[valIdx].answer,
        textRu: topic.questions[valIdx].textRu,
        answerRu: topic.questions[valIdx].answerRu,
        media: topic.questions[valIdx].media,
      },
      played: false,
      value,
    })),
  );

  // Place 2 cat-in-bag and 2 auction randomly (not in first column)
  const positions: [number, number][] = [];
  for (let r = 0; r < 6; r++) {
    for (let c = 1; c < 5; c++) {
      positions.push([r, c]);
    }
  }
  const shuffled = shuffle(positions);

  for (let i = 0; i < 2; i++) {
    const [r, c] = shuffled[i];
    board[r][c] = {
      ...board[r][c],
      type: "catInBag",
      question: {
        text: catBagQs[i].text,
        answer: catBagQs[i].answer,
        textRu: catBagQs[i].textRu,
        answerRu: catBagQs[i].answerRu,
        media: catBagQs[i].media,
        topic: catBagQs[i].topic,
        topicRu: catBagQs[i].topicRu,
      },
    };
  }

  for (let i = 2; i < 4; i++) {
    const [r, c] = shuffled[i];
    board[r][c] = { ...board[r][c], type: "auction" };
  }

  return {
    board,
    topics: topicData.map((t) => t.name),
    topicsRu: topicData.map((t) => t.nameRu),
  };
}
