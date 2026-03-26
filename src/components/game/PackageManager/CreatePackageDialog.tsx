import { useEffect, useRef } from "react";

interface Props {
  packageNameLabel: string;
  createLabel: string;
  newPackageName: string;
  setNewPackageName: (value: string) => void;
  onCreate: () => void;
}

export function CreatePackageDialog({
  packageNameLabel,
  createLabel,
  newPackageName,
  setNewPackageName,
  onCreate,
}: Props) {
  const packageNameInputId = "new-package-name";
  const packageNameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    packageNameInputRef.current?.focus();
  }, []);

  return (
    <div className="bg-muted p-4 rounded mb-4">
      <label
        htmlFor={packageNameInputId}
        className="block text-sm font-medium mb-2"
      >
        {packageNameLabel}
      </label>
      <div className="flex gap-2">
        <input
          id={packageNameInputId}
          ref={packageNameInputRef}
          type="text"
          value={newPackageName}
          onChange={(e) => setNewPackageName(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && onCreate()}
          className="flex-1 px-3 py-2 rounded bg-background border border-input"
          placeholder="My Custom Questions"
        />
        <button
          onClick={onCreate}
          disabled={!newPackageName.trim()}
          className="bg-primary hover:bg-primary/80 text-primary-foreground px-4 py-2 rounded font-medium transition-colors disabled:opacity-50"
        >
          {createLabel}
        </button>
      </div>
    </div>
  );
}
