import { useTranslation } from "react-i18next";
import { SUPPORTED_LANGS } from "../constants/languages";
import { getLangPrefix } from "../utils/langPrefix";
import type { Lang } from "./get-site-metadata";

export const useCurrentLang = (): { lang: Lang; langPrefix: string } => {
  const { i18n } = useTranslation();
  const raw = i18n.language;
  const lang: Lang = SUPPORTED_LANGS.includes(raw as Lang)
    ? (raw as Lang)
    : "fr";
  const langPrefix = getLangPrefix(lang);
  return { lang, langPrefix };
};
