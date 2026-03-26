import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { translations } from "@/lib/translations";

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: translations.en },
    ru: { translation: translations.ru },
  },
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
  showSupportNotice: false,
});
