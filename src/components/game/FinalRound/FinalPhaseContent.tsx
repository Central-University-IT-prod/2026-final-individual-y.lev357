import { FinalBetsPhase } from "./FinalBetsPhase";
import { FinalQuestionPhase } from "./FinalQuestionPhase";
import { FinalRevealPhase } from "./FinalRevealPhase";
import { FinalTopicPhase } from "./FinalTopicPhase";
import type { FinalPhaseContentProps } from "./types";

export function renderFinalPhaseContent({
  state,
  fr,
  currentPlayerIdx,
  currentPlayer,
  hasAnswered,
  fTopic,
  qText,
  qAns,
  answer,
  setAnswer,
  handleSubmitAnswer,
  handleTimerExpired,
  handleTranscript,
  betInput,
  setBetInput,
  dispatch,
  eligiblePlayerNames,
  t,
}: FinalPhaseContentProps) {
  switch (state.phase) {
    case "finalTopic":
      return (
        <FinalTopicPhase
          topic={fTopic}
          eligiblePlayerNames={eligiblePlayerNames}
          dispatch={dispatch}
          t={t}
        />
      );
    case "finalBets":
      return currentPlayer ? (
        <FinalBetsPhase
          fr={fr}
          currentPlayerIdx={currentPlayerIdx}
          currentPlayer={currentPlayer}
          betInput={betInput}
          setBetInput={setBetInput}
          dispatch={dispatch}
          resetBetInput={() => setBetInput(1)}
          t={t}
        />
      ) : null;
    case "finalQuestion":
      return currentPlayer ? (
        <FinalQuestionPhase
          fr={fr}
          currentPlayerIdx={currentPlayerIdx}
          currentPlayer={currentPlayer}
          hasAnswered={hasAnswered}
          topic={fTopic}
          qText={qText}
          qAns={qAns}
          answer={answer}
          setAnswer={setAnswer}
          handleSubmitAnswer={handleSubmitAnswer}
          handleTimerExpired={handleTimerExpired}
          handleTranscript={handleTranscript}
          state={state}
          dispatch={dispatch}
          t={t}
        />
      ) : null;
    case "finalReveal":
      return (
        <FinalRevealPhase
          fr={fr}
          players={state.players}
          dispatch={dispatch}
          t={t}
        />
      );
    default:
      return null;
  }
}
