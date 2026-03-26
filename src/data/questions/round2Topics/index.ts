import type { TopicData } from "../types";
import { round2TopicsGroupA } from "./groupA";
import { round2TopicsGroupB } from "./groupB";

export const round2Topics: TopicData[] = [
  ...round2TopicsGroupA,
  ...round2TopicsGroupB,
];
