import { CatAnsweringPhase } from "./CatAnsweringPhase";
import { CatFeedbackPhase } from "./CatFeedbackPhase";
import { CatPlaceBetPhase } from "./CatPlaceBetPhase";
import { CatSelectPlayerPhase } from "./CatSelectPlayerPhase";
import { CatShowTopicPhase } from "./CatShowTopicPhase";
import type { CatPhaseContentProps } from "./types";

export function renderCatPhaseContent({
  cs,
  state,
  topic,
  qText,
  qAns,
  answer,
  setAnswer,
  minBet,
  maxBet,
  answerLabel,
  dispatch,
  handleSubmit,
  handleTranscript,
  t,
}: CatPhaseContentProps) {
  switch (cs.subPhase) {
    case "selectPlayer":
      return (
        <CatSelectPlayerPhase
          cs={cs}
          players={state.players}
          dispatch={dispatch}
          t={t}
        />
      );
    case "showTopic":
      return (
        <CatShowTopicPhase
          cs={cs}
          players={state.players}
          topic={topic}
          dispatch={dispatch}
          t={t}
        />
      );
    case "placeBet":
      return (
        <CatPlaceBetPhase
          cs={cs}
          players={state.players}
          minBet={minBet}
          maxBet={maxBet}
          dispatch={dispatch}
          t={t}
        />
      );
    case "answering":
      return (
        <CatAnsweringPhase
          cs={cs}
          state={state}
          topic={topic}
          qText={qText}
          qAns={qAns}
          answer={answer}
          setAnswer={setAnswer}
          handleSubmit={handleSubmit}
          handleTranscript={handleTranscript}
          t={t}
        />
      );
    case "feedback":
      return (
        <CatFeedbackPhase
          cs={cs}
          answerLabel={answerLabel}
          dispatch={dispatch}
          t={t}
        />
      );
    default:
      return null;
  }
}
