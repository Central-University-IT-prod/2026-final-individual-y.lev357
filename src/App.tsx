import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Outlet, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { AnimatePresence } from "framer-motion";
import NotFound from "./pages/NotFound";
import SettingsControl from "@/components/game/SettingsControl";
import { GameStateProvider } from "@/context/GameStateContext";
import { useGameStateContext } from "@/context/useGameStateContext";
import RootRedirect from "./pages/RootRedirect";
import SetupLayout from "./components/layout/SetupLayout";
import SetupPage from "./pages/setup/SetupPage";
import ShopPage from "./pages/setup/ShopPage";
import StatsPage from "./pages/setup/StatsPage";
import PackageManagerPage from "./pages/setup/PackageManagerPage";
import QuestionEditorPage from "./pages/setup/QuestionEditorPage";
import GamePage from "./pages/game/GamePage";
import HostOverlay from "@/components/game/HostOverlay";
import { useHostReactions } from "@/hooks/useHostReactions";

const queryClient = new QueryClient();

const AppShell = () => {
  const { state, dispatch } = useGameStateContext();
  const { hostProfile, currentReaction } = useHostReactions(state);

  return (
    <>
      <SettingsControl state={state} dispatch={dispatch} />
      <AnimatePresence mode="wait">
        {state.phase !== "setup" && currentReaction && (
          <HostOverlay hostProfile={hostProfile} reaction={currentReaction} />
        )}
      </AnimatePresence>
      <Outlet />
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
    >
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          <Routes>
            <Route
              element={
                <GameStateProvider>
                  <AppShell />
                </GameStateProvider>
              }
            >
              <Route path="/" element={<RootRedirect />} />
              <Route path="/game" element={<GamePage />} />
              <Route path="/setup" element={<SetupLayout />}>
                <Route index element={<SetupPage />} />
                <Route path="shop" element={<ShopPage />} />
                <Route path="stats" element={<StatsPage />} />
                <Route path="packages" element={<PackageManagerPage />} />
                <Route path="questions" element={<QuestionEditorPage />} />
              </Route>
            </Route>
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
