import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import fr from "./locales/fr.json";
import en from "./locales/en.json";
import de from "./locales/de.json";
import { SUPPORTED_LANGS } from "./constants/languages";

const isBrowser = typeof window !== "undefined";

const i18n = i18next.createInstance();
i18n.use(initReactI18next);
if (isBrowser) {
  i18n.use(LanguageDetector);
}

void i18n.init({
  fallbackLng: "fr",
  supportedLngs: SUPPORTED_LANGS,
  nonExplicitSupportedLngs: true,
  resources: {
    fr: { translation: fr },
    en: { translation: en },
    de: { translation: de },
  },
  interpolation: { escapeValue: false },
  detection: {
    order: ["path", "navigator"],
  },
});

export default i18n;
