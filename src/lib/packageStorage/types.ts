import type { TopicData, Question } from "@/data/questions";

export type { TopicData, Question };
export type CatInBagQuestion = Question;

export interface FinalRoundData {
  topic: string;
  topicRu: string;
  question: Question;
}

export interface QuestionPackage {
  id: string;
  name: string;
  version: string;
  createdAt: string;
  updatedAt: string;
  round1Topics: TopicData[];
  round2Topics: TopicData[];
  catInBagQuestions: CatInBagQuestion[];
  finalRound: FinalRoundData;
}

export interface ValidationError {
  field: string;
  message: string;
}

export type JsonRecord = Record<string, unknown>;
