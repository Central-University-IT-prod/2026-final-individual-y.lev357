import { motion } from "framer-motion";
import AvatarCustomizer from "../AvatarCustomizer";
import { getPlayerBorderClass, getPlayerColorClass } from "./playerClasses";
import type { PlayerSetupCardProps } from "./types";

export function PlayerSetupCard(props: PlayerSetupCardProps) {
  const {
    index,
    name,
    assigningIdx,
    onKeyDown,
    onToggleCustomizer,
    onUpdateCustomization,
    openCustomizer,
    customization,
    language,
  } = props;

  return (
    <motion.div
      key={index}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2 + index * 0.1 }}
      className={`relative rounded-lg border-2 bg-card p-4 ${getPlayerBorderClass(index)} ${assigningIdx === index ? "ring-2 ring-primary bg-secondary/50" : ""}`}
      onKeyDown={(e) => onKeyDown(e, index)}
      tabIndex={assigningIdx === index ? 0 : -1}
    >
      <CardHeader {...props} />

      <div data-tour={index === 0 ? "setup-player-customize" : undefined}>
        <NameInput {...props} />

        <AvatarCustomizer
          customization={customization}
          onChange={(c) => onUpdateCustomization(index, c)}
          isOpen={openCustomizer === index}
          onToggle={() => onToggleCustomizer(index)}
          playerIndex={index}
          language={language}
          playerName={name.trim() || undefined}
        />
      </div>

      <StorageActions {...props} />
    </motion.div>
  );
}

function CardHeader({
  index,
  assigningIdx,
  onSetAssigning,
  t,
  customKey,
  namesLength,
  onRemove,
}: PlayerSetupCardProps) {
  return (
    <div className="mb-2 flex items-center gap-3">
      <span className={`text-sm font-bold ${getPlayerColorClass(index)}`}>
        {t(($) => $["player_n"], { n: index + 1 })}
      </span>
      <button
        onClick={() => onSetAssigning(index)}
        data-tour={index === 0 ? "setup-player-key" : undefined}
        className={`ml-auto flex items-center gap-1.5 rounded px-2 py-1 transition-all text-xs ${
          assigningIdx === index
            ? "animate-pulse bg-primary text-primary-foreground"
            : "bg-secondary text-muted-foreground hover:text-foreground"
        }`}
      >
        {t(($) => $["key_label"])}:{" "}
        <strong
          className={
            assigningIdx === index
              ? "text-primary-foreground"
              : "text-foreground"
          }
        >
          {assigningIdx === index
            ? t(($) => $["press_any_key"])
            : customKey.display}
        </strong>
      </button>
      {namesLength > 2 ? (
        <button
          onClick={() => onRemove(index)}
          data-tour={index === 0 ? "setup-remove-player" : undefined}
          className="p-1 text-muted-foreground transition-colors hover:text-destructive"
          title={t(($) => $["remove_player"])}
        >
          ✕
        </button>
      ) : null}
    </div>
  );
}

function NameInput({
  index,
  name,
  onNameChange,
  assigningIdx,
  onEnterStart,
  error,
  t,
}: PlayerSetupCardProps) {
  return (
    <>
      <input
        type="text"
        data-tour={index === 0 ? "setup-player-name" : undefined}
        value={name}
        onChange={(e) => onNameChange(index, e.target.value)}
        disabled={assigningIdx !== null}
        placeholder={t(($) => $["enter_name"])}
        maxLength={20}
        className="w-full rounded-md border border-border bg-muted px-3 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        onKeyDown={(e) => {
          if (e.key === "Enter" && assigningIdx === null) onEnterStart();
        }}
      />
      {error ? <p className="mt-1 text-sm text-destructive">{error}</p> : null}
    </>
  );
}

function StorageActions({
  index,
  onOpenProfileManager,
  onSaveProfile,
  name,
  t,
}: PlayerSetupCardProps) {
  return (
    <div
      className="mt-2 flex gap-2"
      data-tour={index === 0 ? "setup-player-storage" : undefined}
    >
      <button
        type="button"
        onClick={() => onOpenProfileManager(index)}
        className="flex-1 rounded border border-border bg-secondary px-2 py-1.5 text-xs text-muted-foreground transition-all hover:text-foreground"
      >
        📂 {t(($) => $["load_profile"])}
      </button>
      <button
        type="button"
        onClick={() => onSaveProfile(index)}
        disabled={!name.trim()}
        className="flex-1 rounded border border-border bg-secondary px-2 py-1.5 text-xs text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
      >
        💾 {t(($) => $["save_profile"])}
      </button>
    </div>
  );
}
