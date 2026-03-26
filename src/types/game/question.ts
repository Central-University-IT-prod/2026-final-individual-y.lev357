export type QuestionMediaType = "image" | "video";

export interface QuestionMedia {
  type: QuestionMediaType;
  src: string;
  alt?: string;
  captionsSrc?: string;
}

export interface Question {
  text: string;
  answer: string;
  textRu: string;
  answerRu: string;
  media?: QuestionMedia;
  topic?: string;
  topicRu?: string;
}
