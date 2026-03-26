import type {
  QuestionPackage,
  TopicData,
  Question,
  CatInBagQuestion,
  FinalRoundData,
} from "@/lib/packageStorage";

export interface Props {
  language: "en" | "ru";
  onClose: () => void;
  onQuestionsChanged?: () => void;
  fullPage?: boolean;
}

export type TabType = "round1" | "round2" | "catInBag" | "final";
export type MediaType = "none" | "image" | "video";

export type Translator = (
  key: string,
  options?: Record<string, unknown>,
) => string;

export interface CommonEditorProps {
  t: Translator;
  pkg: QuestionPackage;
  renderMediaEditor: (
    question: Question,
    onChange: (updates: Partial<Question>) => void,
  ) => React.ReactNode;
}

export type TopicUpdate = (
  roundNum: 1 | 2,
  topicIndex: number,
  updates: Partial<TopicData>,
) => void;

export type QuestionUpdate = (
  roundNum: 1 | 2,
  topicIndex: number,
  qIndex: number,
  updates: Partial<Question>,
) => void;

export type CatInBagUpdate = (
  index: number,
  updates: Partial<CatInBagQuestion>,
) => void;
export type FinalUpdate = (updates: Partial<FinalRoundData>) => void;
