import { useEffect, useState } from "react";
import { Settings } from "lucide-react";
import type { GameAction, GameState } from "@/types/game";
import SettingsPanelContent from "./SettingsPanelContent";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useTranslation } from "react-i18next";

interface Props {
  state: GameState;
  dispatch: (a: GameAction) => void;
}

export default function SettingsControl({ state, dispatch }: Props) {
  const { t } = useTranslation(undefined, { lng: state.language });
  const [open, setOpen] = useState(false);
  const [isMobileUI, setIsMobileUI] = useState(false);

  useEffect(() => {
    const coarsePointer = window.matchMedia("(pointer: coarse)");
    const noHover = window.matchMedia("(hover: none)");
    const update = () =>
      setIsMobileUI(coarsePointer.matches || noHover.matches);
    update();
    coarsePointer.addEventListener("change", update);
    noHover.addEventListener("change", update);
    return () => {
      coarsePointer.removeEventListener("change", update);
      noHover.removeEventListener("change", update);
    };
  }, []);

  const trigger = (
    <button
      type="button"
      className="fixed right-2 top-2 z-[100] rounded-full border border-border bg-card/90 p-2 text-foreground shadow-xl backdrop-blur-sm transition-all hover:bg-card"
      data-tour="settings-toggle"
      data-testid="settings-toggle"
      aria-label={t(($) => $["settings"])}
      title={t(($) => $["settings"])}
    >
      <Settings className="h-4 w-4" />
      <span className="sr-only">{t(($) => $["settings"])}</span>
    </button>
  );

  if (isMobileUI) {
    return (
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>{trigger}</SheetTrigger>
        <SheetContent side="right" className="z-[110]">
          <SheetHeader className="mb-3">
            <SheetTitle>{t(($) => $["settings"])}</SheetTitle>
          </SheetHeader>
          <SettingsPanelContent state={state} dispatch={dispatch} />
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>
      <PopoverContent align="end" sideOffset={10} className="z-[110] w-[320px]">
        <SettingsPanelContent state={state} dispatch={dispatch} />
      </PopoverContent>
    </Popover>
  );
}
