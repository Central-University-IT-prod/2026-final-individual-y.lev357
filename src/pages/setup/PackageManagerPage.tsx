import { Navigate, useNavigate } from "react-router-dom";
import PackageManager from "@/components/game/PackageManager";
import { useGameStateContext } from "@/context/useGameStateContext";

export default function PackageManagerPage() {
  const navigate = useNavigate();
  const { state, dispatch } = useGameStateContext();

  if (state.phase !== "setup") {
    return <Navigate to="/game" replace />;
  }

  return (
    <PackageManager
      language={state.language}
      onClose={() => navigate("/setup")}
      onPackageChanged={() => dispatch({ type: "NEW_GAME" })}
      fullPage
    />
  );
}
