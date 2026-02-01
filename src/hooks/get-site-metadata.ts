import rawSiteMetadata from "../config/siteMetadata";
import { SUPPORTED_LANGS } from "../constants/languages";

export type Lang = (typeof SUPPORTED_LANGS)[number];
type LangMap = Record<Lang, string>;

interface SiteMeta {
  title: LangMap;
  description: LangMap;
  image: string;
  siteUrl: string;
  phone: string;
  region: string;
  locality: string;
  postalCode: string;
  country: string;
  email: string;
  facebook: string;
  instagram: string;
  telegram: string;
  linkedin: string;
  keywords?: LangMap;
}

const siteMetadata = rawSiteMetadata as SiteMeta;

export function getSiteMetadata(lang: Lang = "fr"): {
  title: string;
  description: string;
  keywords: string;
  image: string;
  siteUrl: string;
  phone: string;
  region: string;
  locality: string;
  postalCode: string;
  country: string;
  email: string;
  facebook: string;
  instagram: string;
  telegram: string;
  linkedin: string;
} {
  const l: Lang = SUPPORTED_LANGS.includes(lang) ? lang : "fr";
  return {
    ...siteMetadata,
    title: siteMetadata.title[l],
    description: siteMetadata.description[l],
    keywords: siteMetadata.keywords?.[l] ?? siteMetadata.keywords?.fr ?? "",
  };
}
