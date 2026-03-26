import { Navigate } from "react-router-dom";
import Shop from "@/components/game/Shop";
import { useGameStateContext } from "@/context/useGameStateContext";

export default function ShopPage() {
  const { state } = useGameStateContext();

  if (state.phase !== "setup") {
    return <Navigate to="/game" replace />;
  }

  return (
    <Shop
      language={state.language}
      knownNames={state.players.map((player) => player.name)}
    />
  );
}
