import { Navigate } from "react-router-dom";
import { useGameStateContext } from "@/context/useGameStateContext";

export default function RootRedirect() {
  const { state } = useGameStateContext();
  const destination = state.phase === "setup" ? "/setup" : "/game";

  return <Navigate to={destination} replace />;
}
