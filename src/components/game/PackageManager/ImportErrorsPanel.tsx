interface Props {
  title: string;
  errors: string[];
}

export function ImportErrorsPanel({ title, errors }: Props) {
  if (errors.length === 0) return null;

  return (
    <div className="bg-destructive/10 border border-destructive/50 p-4 rounded mb-4">
      <h3 className="font-bold text-destructive mb-2">{title}</h3>
      <ul className="text-sm space-y-1 text-destructive/90">
        {errors.slice(0, 10).map((err, idx) => (
          <li key={idx}>• {err}</li>
        ))}
        {errors.length > 10 && (
          <li>• ... and {errors.length - 10} more errors</li>
        )}
      </ul>
    </div>
  );
}
