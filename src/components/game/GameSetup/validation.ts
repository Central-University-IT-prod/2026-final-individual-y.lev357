export function validateNames(
  names: string[],
  t: ReturnType<typeof import("react-i18next").useTranslation>["t"],
): string[] {
  const newErrors: string[] = names.map((n) => {
    const trimmed = n.trim();
    if (!trimmed) return t(($) => $["err_name_required"]);
    if (trimmed.length > 20) return t(($) => $["err_name_max"]);
    return "";
  });
  const trimmed = names.map((n) => n.trim().toLowerCase());
  for (let i = 0; i < names.length; i++) {
    if (
      !newErrors[i] &&
      trimmed[i] &&
      trimmed.filter((t_str) => t_str === trimmed[i]).length > 1
    ) {
      newErrors[i] = t(($) => $["err_name_unique"]);
    }
  }
  return newErrors;
}
