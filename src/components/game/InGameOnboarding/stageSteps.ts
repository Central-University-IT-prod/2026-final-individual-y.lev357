import type { StageStepsMap } from "./types";
import type { useTranslation } from "react-i18next";

export function getStageSteps(
  t: ReturnType<typeof useTranslation>["t"],
): StageStepsMap {
  return {
    setup: [
      {
        element: '[data-tour="settings-toggle"]',
        popover: {
          title: t(($) => $["onboarding_setup_sidebar_title"]),
          description: t(($) => $["onboarding_setup_sidebar_desc"]),
          side: "bottom",
          align: "start",
        },
      },
      {
        element: '[data-tour="setup-player-name"]',
        popover: {
          title: t(($) => $["onboarding_setup_name_title"]),
          description: t(($) => $["onboarding_setup_name_desc"]),
          side: "bottom",
        },
      },
      {
        element: '[data-tour="setup-remove-player"]',
        popover: {
          title: t(($) => $["onboarding_setup_remove_title"]),
          description: t(($) => $["onboarding_setup_remove_desc"]),
          side: "bottom",
        },
      },
      {
        element: '[data-tour="setup-player-key"]',
        popover: {
          title: t(($) => $["onboarding_setup_key_title"]),
          description: t(($) => $["onboarding_setup_key_desc"]),
          side: "bottom",
        },
      },
      {
        element: '[data-tour="setup-player-customize"]',
        popover: {
          title: t(($) => $["onboarding_setup_customize_title"]),
          description: t(($) => $["onboarding_setup_customize_desc"]),
          side: "bottom",
        },
      },
      {
        element: '[data-tour="setup-player-storage"]',
        popover: {
          title: t(($) => $["onboarding_setup_storage_title"]),
          description: t(($) => $["onboarding_setup_storage_desc"]),
          side: "top",
        },
      },
      {
        element: '[data-tour="setup-start-button"]',
        popover: {
          title: t(($) => $["onboarding_setup_start_title"]),
          description: t(($) => $["onboarding_setup_start_desc"]),
          side: "top",
        },
      },
    ],
    board: [
      {
        element: '[data-tour="board-turn-indicator"]',
        popover: {
          title: t(($) => $["onboarding_board_turn_title"]),
          description: t(($) => $["onboarding_board_turn_desc"]),
          side: "bottom",
        },
      },
      {
        element: '[data-tour="board-question-cell"]',
        popover: {
          title: t(($) => $["onboarding_board_cell_title"]),
          description: t(($) => $["onboarding_board_cell_desc"]),
          side: "bottom",
        },
      },
      {
        element: '[data-tour="settings-toggle"]',
        popover: {
          title: t(($) => $["onboarding_board_dev_tools_title"]),
          description: t(($) => $["onboarding_board_dev_tools_desc"]),
          side: "bottom",
          align: "start",
        },
      },
    ],
    question: [
      {
        element: '[data-tour="question-card"]',
        popover: {
          title: t(($) => $["onboarding_question_card_title"]),
          description: t(($) => $["onboarding_question_card_desc"]),
          side: "bottom",
        },
      },
      {
        element: '[data-tour="question-timer"]',
        popover: {
          title: t(($) => $["onboarding_question_timer_title"]),
          description: t(($) => $["onboarding_question_timer_desc"]),
          side: "top",
        },
      },
      {
        element: '[data-tour="question-players"]',
        popover: {
          title: t(($) => $["onboarding_question_players_title"]),
          description: t(($) => $["onboarding_question_players_desc"]),
          side: "top",
        },
      },
    ],
    answering: [
      {
        element: '[data-tour="answer-input"]',
        popover: {
          title: t(($) => $["onboarding_answering_input_title"]),
          description: t(($) => $["onboarding_answering_input_desc"]),
          side: "top",
        },
      },
      {
        element: '[data-tour="answer-voice"]',
        popover: {
          title: t(($) => $["onboarding_answering_voice_title"]),
          description: t(($) => $["onboarding_answering_voice_desc"]),
          side: "top",
        },
      },
      {
        element: '[data-tour="answer-submit"]',
        popover: {
          title: t(($) => $["onboarding_answering_submit_title"]),
          description: t(($) => $["onboarding_answering_submit_desc"]),
          side: "top",
        },
      },
    ],
  };
}
