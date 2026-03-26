import { Navigate } from "react-router-dom";
import GameStats from "@/components/game/GameStats";
import { useGameStateContext } from "@/context/useGameStateContext";

export default function StatsPage() {
  const { state } = useGameStateContext();

  if (state.phase !== "setup") {
    return <Navigate to="/game" replace />;
  }

  return <GameStats language={state.language} />;
}
