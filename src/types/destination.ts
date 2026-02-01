import { SUPPORTED_LANGS } from "../constants/languages";

export type Lang = (typeof SUPPORTED_LANGS)[number];
export type Localized<T = string> = Partial<Record<Lang, T>>;

export interface Destination {
  slug: string;
  img?: string;
  titles?: Localized;
  description?: Localized;
  sujet?: Localized;
  seo?: Localized<{ title?: string; description?: string }>;
}
