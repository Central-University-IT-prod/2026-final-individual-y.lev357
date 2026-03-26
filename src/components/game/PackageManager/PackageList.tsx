import type { PackageListProps } from "./types";

export function PackageList({
  packages,
  activeId,
  confirmDelete,
  labels,
  formatTopics,
  formatQuestions,
  onSetActive,
  onExport,
  onDelete,
}: PackageListProps) {
  if (packages.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-12">
        <p className="text-lg">{labels.noPackages}</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {packages.map((pkg) => (
        <div
          key={pkg.id}
          className={`border-2 rounded-lg p-4 ${
            pkg.id === activeId
              ? "border-primary bg-primary/5"
              : "border-border bg-card"
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-bold text-lg">{pkg.name}</h3>
                {pkg.id === activeId && (
                  <span className="bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded">
                    {labels.activePackage}
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                v{pkg.version} • {labels.created}:{" "}
                {new Date(pkg.createdAt).toLocaleDateString()}
              </p>
              <div className="text-xs text-muted-foreground mt-2 grid grid-cols-2 gap-2">
                <span>
                  {labels.round1}: {formatTopics(pkg.round1Topics.length)}
                </span>
                <span>
                  {labels.round2}: {formatTopics(pkg.round2Topics.length)}
                </span>
                <span>
                  {labels.catInBag}:{" "}
                  {formatQuestions(pkg.catInBagQuestions.length)}
                </span>
                <span>
                  {labels.finalRound}: {pkg.finalRound ? "✓" : "✗"}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              {pkg.id !== activeId && (
                <button
                  onClick={() => onSetActive(pkg.id)}
                  className="bg-accent hover:bg-accent/80 text-accent-foreground px-3 py-1.5 rounded text-sm font-medium transition-colors"
                >
                  {labels.setActive}
                </button>
              )}
              <button
                onClick={() => onExport(pkg)}
                className="bg-secondary hover:bg-secondary/80 text-secondary-foreground px-3 py-1.5 rounded text-sm font-medium transition-colors"
              >
                📤 {labels.exportPackage}
              </button>
              {pkg.id !== "default" && (
                <button
                  onClick={() => onDelete(pkg.id)}
                  className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                    confirmDelete === pkg.id
                      ? "bg-destructive text-destructive-foreground"
                      : "bg-destructive/10 text-destructive hover:bg-destructive/20"
                  }`}
                >
                  {confirmDelete === pkg.id
                    ? labels.confirmDelete
                    : labels.delete}
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
