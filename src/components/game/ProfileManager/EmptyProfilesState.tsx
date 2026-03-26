import type { TranslationFn } from "./types";

interface EmptyProfilesStateProps {
  t: TranslationFn;
}

export function EmptyProfilesState({ t }: EmptyProfilesStateProps) {
  return (
    <div className="text-center py-12">
      <p className="text-muted-foreground text-lg">
        {t(($) => $["no_profiles"])}
      </p>
      <p className="text-muted-foreground text-sm mt-2">
        {t(($) => $["no_profiles_desc"])}
      </p>
    </div>
  );
}
