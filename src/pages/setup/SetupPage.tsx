import { Navigate } from "react-router-dom";
import GameSetup from "@/components/game/GameSetup";
import { useGameStateContext } from "@/context/useGameStateContext";
import InGameOnboarding from "@/components/game/InGameOnboarding";

export default function SetupPage() {
  const { state, dispatch } = useGameStateContext();

  if (state.phase !== "setup") {
    return <Navigate to="/game" replace />;
  }

  return (
    <>
      <InGameOnboarding state={state} />
      <GameSetup state={state} dispatch={dispatch} />
    </>
  );
}
