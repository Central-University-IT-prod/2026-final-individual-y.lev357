import { Navigate, useNavigate } from "react-router-dom";
import QuestionEditor from "@/components/game/QuestionEditor";
import QuestionEditorOnboarding from "@/components/game/QuestionEditorOnboarding";
import { useGameStateContext } from "@/context/useGameStateContext";

export default function QuestionEditorPage() {
  const navigate = useNavigate();
  const { state, dispatch } = useGameStateContext();

  if (state.phase !== "setup") {
    return <Navigate to="/game" replace />;
  }

  return (
    <>
      <QuestionEditorOnboarding language={state.language} />
      <QuestionEditor
        language={state.language}
        onClose={() => navigate("/setup")}
        onQuestionsChanged={() => dispatch({ type: "NEW_GAME" })}
        fullPage
      />
    </>
  );
}
