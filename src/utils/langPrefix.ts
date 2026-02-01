import type { Lang } from "../hooks/get-site-metadata";

export const getLangPrefix = (lang: Lang): string => {
  return lang === "fr" ? "" : `/${lang}`;
};
