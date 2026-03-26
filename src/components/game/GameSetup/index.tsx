import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  DEFAULT_CUSTOMIZATION,
  type Player,
  type PlayerCustomization,
} from "@/types/game";
import {
  createProfile,
  isProfileNameTaken,
  type PlayerProfile,
} from "@/lib/profileStorage";
import { toast } from "@/hooks/use-toast";
import { DEFAULT_KEYS } from "./constants";
import { validateNames } from "./validation";
import { GameSetupView } from "./GameSetupView";
import type { GameSetupProps, KeyBinding } from "./types";

export default function GameSetup({ state, dispatch }: GameSetupProps) {
  const [names, setNames] = useState(["", "", ""]);
  const [errors, setErrors] = useState<string[]>(["", "", ""]);
  const [customKeys, setCustomKeys] = useState<KeyBinding[]>(DEFAULT_KEYS);
  const [assigningIdx, setAssigningIdx] = useState<number | null>(null);
  const [customizations, setCustomizations] = useState<PlayerCustomization[]>(
    Array(3)
      .fill(null)
      .map(() => ({ ...DEFAULT_CUSTOMIZATION })),
  );
  const [openCustomizer, setOpenCustomizer] = useState<number | null>(null);
  const [showProfileManager, setShowProfileManager] = useState(false);
  const [currentPlayerSlot, setCurrentPlayerSlot] = useState<number | null>(
    null,
  );
  const { t } = useTranslation(undefined, { lng: state.language });

  const validate = () => {
    const newErrors = validateNames(names, t);
    setErrors(newErrors);
    return newErrors.every((e) => !e);
  };

  const handleStart = () => {
    if (!validate()) return;
    const players: Player[] = names.map((name, i) => ({
      name: name.trim(),
      score: 0,
      key: customKeys[i].code,
      keyDisplay: customKeys[i].display,
      customization: customizations[i],
    }));
    dispatch({ type: "START_GAME", players });
  };

  const handleKeyDown = (e: React.KeyboardEvent, i: number) => {
    if (assigningIdx !== i) return;
    e.preventDefault();
    const newKeys = [...customKeys];
    newKeys[i] = {
      code: e.code,
      display: e.key.length === 1 ? e.key.toUpperCase() : e.key,
    };
    setCustomKeys(newKeys);
    setAssigningIdx(null);
  };

  const onNameChange = (i: number, value: string) => {
    const newNames = [...names];
    newNames[i] = value;
    setNames(newNames);
    if (!errors[i]) return;
    const newErrors = [...errors];
    newErrors[i] = "";
    setErrors(newErrors);
  };

  const updateCustomization = (i: number, c: PlayerCustomization) => {
    const next = [...customizations];
    next[i] = c;
    setCustomizations(next);
  };

  const handleLoadProfile = (profile: PlayerProfile) => {
    if (currentPlayerSlot === null) return;
    const newNames = [...names];
    newNames[currentPlayerSlot] = profile.name;
    const newCustomizations = [...customizations];
    newCustomizations[currentPlayerSlot] = profile.customization;
    setNames(newNames);
    setCustomizations(newCustomizations);
    toast({ title: t(($) => $["profile_saved"]) });
  };

  const handleSaveProfile = (playerIndex: number) => {
    const name = names[playerIndex].trim();
    if (!name)
      return toast({
        title: t(($) => $["err_name_required"]),
        variant: "destructive",
      });
    if (isProfileNameTaken(name))
      return toast({
        title: t(($) => $["profile_name_taken"]),
        variant: "destructive",
      });
    createProfile(name, customizations[playerIndex]);
    toast({ title: t(($) => $["profile_saved"]) });
  };

  const addPlayer = () => {
    if (names.length >= 6) return;
    setNames([...names, ""]);
    setErrors([...errors, ""]);
    setCustomizations([...customizations, { ...DEFAULT_CUSTOMIZATION }]);
  };

  const removePlayer = (idx: number) => {
    if (names.length <= 2) return;
    setNames(names.filter((_, j) => j !== idx));
    setErrors(errors.filter((_, j) => j !== idx));
    setCustomizations(customizations.filter((_, j) => j !== idx));
    if (assigningIdx === idx) setAssigningIdx(null);
  };

  return (
    <GameSetupView
      language={state.language}
      names={names}
      errors={errors}
      customKeys={customKeys}
      assigningIdx={assigningIdx}
      customizations={customizations}
      openCustomizer={openCustomizer}
      showProfileManager={showProfileManager}
      onCloseProfileManager={() => {
        setShowProfileManager(false);
        setCurrentPlayerSlot(null);
      }}
      onLoadProfile={handleLoadProfile}
      onKeyDown={handleKeyDown}
      onSetAssigning={setAssigningIdx}
      onRemovePlayer={removePlayer}
      onNameChange={onNameChange}
      onStart={handleStart}
      onUpdateCustomization={updateCustomization}
      onToggleCustomizer={(idx) =>
        setOpenCustomizer(openCustomizer === idx ? null : idx)
      }
      onOpenProfileManager={(idx) => {
        setCurrentPlayerSlot(idx);
        setShowProfileManager(true);
      }}
      onSaveProfile={handleSaveProfile}
      onAddPlayer={addPlayer}
      t={t}
    />
  );
}
