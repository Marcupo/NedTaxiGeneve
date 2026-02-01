import type { Lang } from "../../types/destination";

// Detect structure
const dirFr = import.meta.glob("/src/content/destinations/fr/*.{md,mdx}", {
  eager: true,
  query: "?raw",
  import: "default",
});

const useDir = Object.keys(dirFr).length > 0;

const files: Record<Lang, Record<string, string>> = { fr: {}, en: {}, de: {} };

if (useDir) {
  const frFiles = dirFr;
  const enFiles = import.meta.glob("/src/content/destinations/en/*.{md,mdx}", {
    eager: true,
    query: "?raw",
    import: "default",
  });
  const deFiles = import.meta.glob("/src/content/destinations/de/*.{md,mdx}", {
    eager: true,
    query: "?raw",
    import: "default",
  });

  const toSlug = (p: string): string => {
    const parts = p.split("/");
    const filename = parts[parts.length - 1];
    return filename ? filename.replace(/\.(md|mdx)$/, "") : "";
  };
  for (const [p, m] of Object.entries(frFiles))
    files.fr[toSlug(p)] = m as string;
  for (const [p, m] of Object.entries(enFiles))
    files.en[toSlug(p)] = m as string;
  for (const [p, m] of Object.entries(deFiles))
    files.de[toSlug(p)] = m as string;
} else {
  const all = import.meta.glob("/src/content/destinations/*.{md,mdx}", {
    eager: true,
    query: "?raw",
    import: "default",
  });
  const reg = /\/([a-z0-9-]+)(?:\.(fr|en|de))?\.(md|mdx)$/;
  for (const [p, m] of Object.entries(all)) {
    const match = reg.exec(p);
    if (!match) continue;
    const slug = match[1];
    const locale = (match[2] ?? "fr") as Lang;
    if (slug) {
      files[locale][slug] = m as string;
    }
  }
}

export function getDestinationContent(locale: Lang, slug: string): string {
  const content = files[locale][slug];
  if (!content) throw new Error(`Missing ${locale} content for ${slug}`);
  return content;
}

export function getDestinationSlugs(): string[] {
  // Only slugs that exist for all locales
  return Object.keys(files.fr).filter((s) => files.en[s] && files.de[s]);
}
