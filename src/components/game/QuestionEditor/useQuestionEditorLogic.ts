import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  getActivePackage,
  savePackage,
  type QuestionPackage,
  type TopicData,
  type Question,
  type CatInBagQuestion,
  type FinalRoundData,
} from "@/lib/packageStorage";
import type { MediaType, TabType, Translator } from "./types";

function createMediaUpdate(
  question: Question,
  mediaType: MediaType,
): Partial<Question> {
  if (mediaType === "none") return { media: undefined };

  const currentMedia = question.media;

  if (mediaType === "video") {
    return {
      media: {
        type: "video",
        src: currentMedia ? currentMedia.src : "",
        captionsSrc: currentMedia ? currentMedia.captionsSrc || "" : "",
      },
    };
  }

  return {
    media: {
      type: "image",
      src: currentMedia ? currentMedia.src : "",
      alt: currentMedia ? currentMedia.alt || "" : "",
    },
  };
}

export function useQuestionEditorLogic(
  t: Translator,
  onQuestionsChanged?: () => void,
) {
  const { toast } = useToast();
  const [pkg, setPkg] = useState<QuestionPackage | null>(getActivePackage());
  const [activeTab, setActiveTab] = useState<TabType>("round1");
  const [hasChanges, setHasChanges] = useState(false);

  const handleSave = () => {
    if (!pkg) return;
    savePackage(pkg);
    setHasChanges(false);
    toast({ title: t("questions_saved") });
    onQuestionsChanged?.();
  };

  const handleDiscard = () => {
    setPkg(getActivePackage());
    setHasChanges(false);
  };

  const updateTopic = (
    roundNum: 1 | 2,
    topicIndex: number,
    updates: Partial<TopicData>,
  ) => {
    if (!pkg) return;
    const key = roundNum === 1 ? "round1Topics" : "round2Topics";
    const newTopics = [...pkg[key]];
    newTopics[topicIndex] = { ...newTopics[topicIndex], ...updates };
    setPkg({ ...pkg, [key]: newTopics });
    setHasChanges(true);
  };

  const updateQuestion = (
    roundNum: 1 | 2,
    topicIndex: number,
    qIndex: number,
    updates: Partial<Question>,
  ) => {
    if (!pkg) return;
    const key = roundNum === 1 ? "round1Topics" : "round2Topics";
    const newTopics = [...pkg[key]];
    newTopics[topicIndex].questions[qIndex] = {
      ...newTopics[topicIndex].questions[qIndex],
      ...updates,
    };
    setPkg({ ...pkg, [key]: newTopics });
    setHasChanges(true);
  };

  const updateCatInBag = (
    index: number,
    updates: Partial<CatInBagQuestion>,
  ) => {
    if (!pkg) return;
    const newQuestions = [...pkg.catInBagQuestions];
    newQuestions[index] = { ...newQuestions[index], ...updates };
    setPkg({ ...pkg, catInBagQuestions: newQuestions });
    setHasChanges(true);
  };

  const updateFinalRound = (updates: Partial<FinalRoundData>) => {
    if (!pkg) return;
    setPkg({ ...pkg, finalRound: { ...pkg.finalRound, ...updates } });
    setHasChanges(true);
  };

  const updateMedia = (
    question: Question,
    mediaType: MediaType,
  ): Partial<Question> => createMediaUpdate(question, mediaType);

  return {
    pkg,
    activeTab,
    setActiveTab,
    hasChanges,
    handleSave,
    handleDiscard,
    updateTopic,
    updateQuestion,
    updateCatInBag,
    updateFinalRound,
    updateMedia,
  };
}
