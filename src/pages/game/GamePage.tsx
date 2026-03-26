import { Navigate } from "react-router-dom";
import GameBoard from "@/components/game/GameBoard";
import RegularQuestion from "@/components/game/RegularQuestion";
import CatInBagView from "@/components/game/CatInBagView";
import AuctionView from "@/components/game/AuctionView";
import FinalRound from "@/components/game/FinalRound";
import RoundSummary from "@/components/game/RoundSummary";
import GameResults from "@/components/game/GameResults";
import InGameOnboarding from "@/components/game/InGameOnboarding";
import { useGameStateContext } from "@/context/useGameStateContext";
import type { GameAction, GameState } from "@/types/game";

const DIRECT_PHASE_COMPONENTS = {
  board: GameBoard,
  question: RegularQuestion,
  catInBag: CatInBagView,
  auction: AuctionView,
  roundSummary: RoundSummary,
  gameOver: GameResults,
} as const;

function isFinalPhase(phase: GameState["phase"]): boolean {
  return (
    phase === "finalTopic" ||
    phase === "finalBets" ||
    phase === "finalQuestion" ||
    phase === "finalReveal"
  );
}

function getPhaseContent(state: GameState, dispatch: (a: GameAction) => void) {
  if (isFinalPhase(state.phase)) {
    return <FinalRound state={state} dispatch={dispatch} />;
  }

  const Component =
    DIRECT_PHASE_COMPONENTS[
      state.phase as keyof typeof DIRECT_PHASE_COMPONENTS
    ];
  if (Component) {
    return <Component state={state} dispatch={dispatch} />;
  }

  return <Navigate to="/setup" replace />;
}

export default function GamePage() {
  const { state, dispatch } = useGameStateContext();

  if (state.phase === "setup") {
    return <Navigate to="/setup" replace />;
  }

  return (
    <div className="relative min-h-screen">
      <InGameOnboarding state={state} />
      {getPhaseContent(state, dispatch)}
    </div>
  );
}
