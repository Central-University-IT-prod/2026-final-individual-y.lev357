import type { TopicData } from "../types";
import { round1TopicsGroupA } from "./groupA";
import { round1TopicsGroupB } from "./groupB";

export const round1Topics: TopicData[] = [
  ...round1TopicsGroupA,
  ...round1TopicsGroupB,
];
