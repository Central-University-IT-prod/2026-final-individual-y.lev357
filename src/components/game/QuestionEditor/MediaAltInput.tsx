import type { Question } from "@/lib/packageStorage";

interface Props {
  media: Question["media"];
  show: boolean;
  label: string;
  onChange: (alt: string) => void;
}

export function MediaAltInput({ media, show, label, onChange }: Props) {
  if (!show || !media) return null;
  return (
    <div>
      <label className="block text-xs mb-1">{label}</label>
      <input
        type="text"
        value={media.alt ?? ""}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-2 py-1 rounded bg-background border border-input text-xs"
      />
    </div>
  );
}
