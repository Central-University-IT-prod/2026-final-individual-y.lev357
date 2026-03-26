// -lintignore
import "i18next";
import type { translations } from "@/lib/translations";

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "translation";
    resources: {
      translation: typeof translations.en;
    };
    enableSelector: true;
  }
}
