import React, { ReactNode } from "react";
import { Head } from "vite-react-ssg";
import { getSiteMetadata, type Lang } from "../hooks/get-site-metadata";
import { SUPPORTED_LANGS } from "../constants/languages";
import { useCurrentLang } from "../hooks/useCurrentLang";
import type { Destination } from "../types/destination";
import {
  getHreflangs,
  getMetaTags,
  getJsonLdTaxi,
  getJsonLdOrganization,
  getJsonLdBreadcrumb,
  getJsonLdFAQ,
  getJsonLdProduct,
} from "../utils/seoUtils";

interface SEOProps {
  title?: string;
  description?: string;
  pathname?: string;
  noIndex?: boolean;
  children?: ReactNode;
  headChildren?: ReactNode;
  language?: string;
  schemaType?: "default" | "faq";
  destination?: Destination;
}

const SEO: React.FC<SEOProps> = ({
  title,
  description,
  pathname = "",
  noIndex,
  children,
  headChildren,
  language,
  schemaType = "default",
  destination,
}) => {
  const { lang: currentLang } = useCurrentLang();
  // Résolution de la locale : utilisation stricte de la langue fournie ou fallback sur le contexte global.
  const selectedLanguage =
    language && SUPPORTED_LANGS.includes(language as Lang)
      ? language
      : currentLang;

  const meta = getSiteMetadata(selectedLanguage as Lang);

  const seo = {
    title: title ?? meta.title,
    description: description ?? meta.description,
    image: meta.siteUrl + meta.image,
    url: meta.siteUrl + pathname,
    siteName: meta.title,
    imageWidth: 1200,
    imageHeight: 630,
    locale:
      selectedLanguage === "fr"
        ? "fr_CH"
        : selectedLanguage === "en"
          ? "en_GB"
          : selectedLanguage === "de"
            ? "de_CH"
            : "fr_CH",
    alternates: ["en_GB", "en_US", "de_CH", "de_DE", "fr_FR"].filter(
      (l) =>
        l !==
        (selectedLanguage === "fr"
          ? "fr_CH"
          : selectedLanguage === "en"
            ? "en_GB"
            : selectedLanguage === "de"
              ? "de_CH"
              : "fr_CH"),
    ),
  };

  // Construction des méta-données OpenGraph et Twitter Cards standardisées.
  const metaTags = getMetaTags(seo);

  // Génération des balises hreflang pour l'indexation multilingue correcte.
  const hreflangs = getHreflangs(meta.siteUrl, pathname);

  // Injection conditionnelle des données structurées (JSON-LD) selon le contexte de la page.
  const jsonLds = [
    getJsonLdTaxi(meta),
    getJsonLdOrganization(meta),
    getJsonLdBreadcrumb(pathname, selectedLanguage, meta.siteUrl),
    ...(schemaType === "faq" ? [getJsonLdFAQ(selectedLanguage)] : []),
    ...(destination
      ? [getJsonLdProduct(destination, selectedLanguage, meta.siteUrl)]
      : []),
  ];

  return (
    <>
      <Head>
        <title>{seo.title}</title>
        {/* Canonicalisation de l'URL pour éviter le duplicate content */}
        <link rel="canonical" href={seo.url} />
        {/* Meta robots (noindex/noindex, sinon index/follow par défaut) */}
          content={noIndex ? "noindex, nofollow" : "index, follow"}
        <meta
          name="googlebot"
          content={noIndex ? "noindex, nofollow" : "index, follow"}
        />
        {/* Injection des balises méta dynamiques */}
        {metaTags.map((tag) => (
          <meta key={"property" in tag ? tag.property : tag.name} {...tag} />
        ))}
        {/* Définition des alternatives linguistiques (Hreflang) */}
        {hreflangs.map((link) => (
          <link
            key={link.url || link.lang}
            rel="alternate"
            hrefLang={link.lang}
            href={link.url}
          />
        ))}
        {/* Injection des données structurées pour le SEO riche (Rich Snippets) */}
        {jsonLds.map((ld, idx) =>
          ld ? (
            <script key={idx} type="application/ld+json">
              {JSON.stringify(ld)}
            </script>
          ) : null,
        )}
        {headChildren}
      </Head>
      {children}
    </>
  );
};

export default SEO;
