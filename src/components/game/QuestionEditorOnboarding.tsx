import { useEffect, useRef } from "react";
import { driver } from "driver.js";
import "driver.js/dist/driver.css";
import { useTranslation } from "react-i18next";

const STORAGE_KEY = "quiz-show-editor-onboarding-v1";

interface Props {
  language?: string;
}

function hasSeenEditorOnboarding(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === "done";
  } catch {
    return false;
  }
}

function markEditorOnboardingDone() {
  try {
    localStorage.setItem(STORAGE_KEY, "done");
  } catch {
    // ignore
  }
}

export default function QuestionEditorOnboarding({ language }: Props) {
  const { t } = useTranslation(undefined, { lng: language });
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current || hasSeenEditorOnboarding()) return;

    const timer = window.setTimeout(() => {
      const el = document.querySelector('[data-tour="editor-save"]');
      if (!el) return;

      ran.current = true;

      const tour = driver({
        showProgress: false,
        allowClose: true,
        animate: true,
        nextBtnText: t(($) => $["onboarding_next"]),
        prevBtnText: t(($) => $["onboarding_prev"]),
        doneBtnText: t(($) => $["onboarding_done"]),
        steps: [
          {
            element: '[data-tour="editor-save"]',
            popover: {
              title: t(($) => $["onboarding_editor_save_title"]),
              description: t(($) => $["onboarding_editor_save_desc"]),
              side: "top",
              align: "end",
            },
          },
        ],
        onDestroyed: () => {
          markEditorOnboardingDone();
        },
      });

      tour.drive();
    }, 400);

    return () => window.clearTimeout(timer);
  }, [t]);

  return null;
}
