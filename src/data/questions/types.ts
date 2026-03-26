export interface Question {
  text: string;
  answer: string;
  textRu: string;
  answerRu: string;
  media?: {
    type: "image" | "video";
    src: string;
    alt?: string;
    captionsSrc?: string;
  };
  topic?: string;
  topicRu?: string;
}

export interface TopicData {
  name: string;
  nameRu: string;
  questions: Question[];
}
