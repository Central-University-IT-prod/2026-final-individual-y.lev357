interface HostProfile {
  name: string;
  avatar: string;
}

export const HOST_PROFILE: Record<"en" | "ru", HostProfile> = {
  en: { name: "Alex", avatar: "🎙️" },
  ru: { name: "Алекс", avatar: "🎙️" },
};
