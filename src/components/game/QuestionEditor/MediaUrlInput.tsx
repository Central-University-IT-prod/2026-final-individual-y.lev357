import type { Question } from "@/lib/packageStorage";

interface Props {
  media: Question["media"];
  label: string;
  placeholder: string;
  onChange: (src: string) => void;
}

export function MediaUrlInput({ media, label, placeholder, onChange }: Props) {
  if (!media) return null;
  return (
    <div>
      <label className="block text-xs mb-1">{label}</label>
      <input
        type="url"
        value={media.src}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-2 py-1 rounded bg-background border border-input text-xs"
      />
    </div>
  );
}
