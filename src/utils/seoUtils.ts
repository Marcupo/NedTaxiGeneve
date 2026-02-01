import { faqData } from "../data/faqData";
import { SUPPORTED_LANGS } from "../constants/languages";
import type { Destination, Lang } from "../types/destination";
import { getDestinationPrice } from "../data/destinationPrices";

interface SiteMeta {
  title: string | { fr: string; en: string; de: string };
  description: string | { fr: string; en: string; de: string };
  image: string;
  siteUrl: string;
  phone?: string;
  region?: string;
  facebook?: string;
  instagram?: string;
  telegram?: string;
  linkedin?: string;
  keywords?: string | { fr: string; en: string; de: string };
}

const locales = SUPPORTED_LANGS;

/**
 * Génère les balises hreflang pour le SEO multilingue.
 * Mappe chaque langue supportée vers son URL correspondante pour la page actuelle.
 */
export function getHreflangs(
  siteUrl: string,
  pathname: string,
): { lang: string; url: string }[] {
  const langPattern = SUPPORTED_LANGS.join("|");
  const basePath =
    pathname.replace(new RegExp(`^/(${langPattern})(?=/|$)`), "") || "/";
  const baseUrl = siteUrl.replace(/\/$/, "");

  const hreflangs: { lang: string; url: string }[] = locales.map((lang) => ({
    lang,
    url: baseUrl + (lang === "fr" ? basePath : `/${lang}${basePath}`),
  }));

  hreflangs.push({
    lang: "x-default",
    url: baseUrl + basePath,
  });

  return hreflangs;
}

/**
 * Construit l'ensemble des balises méta standardisées (OpenGraph, Twitter Cards, Description).
 * Assure une présence sociale et SEO cohérente sur toutes les pages.
 */
export function getMetaTags(seo: {
  title: string;
  description: string;
  image: string;
  url: string;
  siteName?: string;
  imageWidth?: string | number;
  imageHeight?: string | number;
  locale?: string;
  alternates?: string[];
}): (
  | { property: string; content: string }
  | { name: string; content: string }
)[] {
  const tags: (
    | { property: string; content: string }
    | { name: string; content: string }
  )[] = [
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: seo.siteName ?? "Ned Taxi Genève" },
    { property: "og:title", content: seo.title },
    { property: "og:description", content: seo.description },
    { property: "og:url", content: seo.url },
    { property: "og:image", content: seo.image },
    { property: "og:image:width", content: String(seo.imageWidth ?? 1200) },
    { property: "og:image:height", content: String(seo.imageHeight ?? 630) },
    { property: "og:locale", content: seo.locale ?? "fr_CH" },
  ];

  if (seo.alternates && Array.isArray(seo.alternates)) {
    seo.alternates.forEach((alt) => {
      tags.push({ property: "og:locale:alternate", content: alt });
    });
  }

  tags.push({ name: "twitter:card", content: "summary_large_image" });
  tags.push({ name: "twitter:title", content: seo.title });
  tags.push({ name: "twitter:description", content: seo.description });
  tags.push({ name: "twitter:image", content: seo.image });
  tags.push({ name: "twitter:url", content: seo.url });
  tags.push({ name: "description", content: seo.description });
  tags.push({ name: "author", content: "Ned Taxi Genève" });

  return tags;
}

/**
 * Génère les données structurées JSON-LD pour une entreprise de Taxi (Schema.org).
 * Inclut les horaires, les zones desservies, et les offres de services.
 */
export function getJsonLdTaxi(
  meta: SiteMeta | null,
): Record<string, unknown> | null {
  if (!meta?.siteUrl) return null;
  return {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    name: meta.title,
    alternateName: "Ned Taxi",
    description: meta.description,
    "@id": meta.siteUrl,
    url: meta.siteUrl,
    areaServed: "Genève",
    priceRange: "$$",
    image: meta.image ? meta.siteUrl + meta.image : undefined,
    logo: `${meta.siteUrl}/logo.webp`,
    provider: {
      "@type": "Organization",
      name: "Ned Taxi Genève",
      telephone: "+41 76 616 97 74",
      email: "nedtaxigeneve@gmail.com",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Avenue de Vaudagne 82",
      addressLocality: "Meyrin",
      addressRegion: "Genève",
      postalCode: "1217",
      addressCountry: "CH",
    },
    hoursAvailable: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "08:00",
        closes: "21:00",
        description: "Heures de service régulier",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        description:
          "Disponible sur réservation en dehors des heures régulières",
      },
    ],
    paymentAccepted: ["Cash", "Credit Card", "TWINT"],
    availableLanguage: [
      {
        "@type": "Language",
        name: "French",
        alternateName: "fr",
      },
      {
        "@type": "Language",
        name: "English",
        alternateName: "en",
      },
      {
        "@type": "Language",
        name: "Serbian",
        alternateName: "sr",
      },
      {
        "@type": "Language",
        name: "Portuguese",
        alternateName: "pt",
      },
      {
        "@type": "Language",
        name: "German",
        alternateName: "de",
        proficiencyLevel: "Basic",
      },
      {
        "@type": "Language",
        name: "Croatian",
        alternateName: "hr",
      },
      {
        "@type": "Language",
        name: "Montenegrin",
        alternateName: "cnr",
      },
      {
        "@type": "Language",
        name: "Bosnian",
        alternateName: "bs",
      },
    ],
    serviceType: [
      {
        "@type": "Service",
        name: "Airport Transfers",
        description:
          "Transferts privés depuis et vers l'aéroport de Genève (GVA). Accueil avec pancarte, suivi de vol et pneus neige garantis.",
      },
      {
        "@type": "Service",
        name: "Ski Resort Transfers",
        description:
          "Transport vers toutes les stations de ski (Chamonix, Zermatt, Crans-Montana, Morgins, Flaine, La Plagne, Verbier, etc.). Van aménagé hiver.",
      },
      {
        "@type": "Service",
        name: "Daily Transportation",
        description: "Service de taxi quotidien dans la région de Genève",
      },
      {
        "@type": "Service",
        name: "International Transport",
        description: "Transport international entre pays",
      },
      {
        "@type": "Service",
        name: "Parcel Delivery",
        description: "Service de livraison de colis",
      },
      {
        "@type": "Service",
        name: "Group Transport",
        description: "Transport de groupes jusqu'à 7 personnes",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services de Transport Ned Taxi Genève",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Transferts Aéroport",
            description:
              "Service de transport depuis et vers l'aéroport de Genève (GVA). Accueil personnalisé et suivi des vols.",
            availableLanguage: [
              "fr",
              "en",
              "sr",
              "pt",
              "de",
              "hr",
              "cnr",
              "bs",
            ],
            serviceType: "Airport Transfer",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Transferts Stations de Ski",
            description:
              "Transport vers les stations de ski des Alpes françaises et suisses. Pneus neige garantis.",
            serviceType: "Ski Resort Transfer",
            areaServed: [
              "Verbier",
              "Zermatt",
              "Gstaad",
              "Crans-Montana",
              "Courchevel",
              "Les Gets",
              "Avoriaz",
              "Flaine",
              "La Plagne",
              "Les Arcs",
              "Val Thorens",
              "Méribel",
            ],
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Transport Longue Distance",
            description:
              "Service de transport inter-villes en Suisse et en France",
            serviceType: "Long Distance Transfer",
            areaServed: [
              "Lausanne",
              "Zurich",
              "Lyon",
              "Grenoble",
              "Annecy",
              "Chamonix",
              "Interlaken",
            ],
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Transport Local",
            description:
              "Service de taxi dans la région genevoise et ses environs",
            serviceType: "Local Transfer",
            areaServed: [
              "Genève",
              "Meyrin",
              "Vernier",
              "Annemasse",
              "Saint-Genis-Pouilly",
              "Ferney-Voltaire",
            ],
          },
        },
      ],
    },
    amenityFeature: [
      {
        "@type": "LocationFeature",
        name: "Vehicle Features",
        value: [
          "Climatisation",
          "WiFi gratuit",
          "Siège bébé disponible",
          "Accessible aux fauteuils roulants",
          "Grand coffre",
          "Pneus neige (Hiver)",
        ],
      },
    ],
    potentialAction: [
      {
        "@type": "ReserveAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "tel:+41766169774",
          name: "Réserver par téléphone",
        },
      },
      {
        "@type": "ReserveAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "mailto:nedtaxigeneve@gmail.com",
          name: "Réserver par email",
        },
      },
    ],
    slogan: "Transport de qualité à Genève et dans toute la région",
    specialty: [
      "Transport aéroport 24/7",
      "Transferts stations de ski",
      "Transport longue distance",
      "Service multilingue",
      "Transport de groupes jusqu'à 7 personnes",
      "Pneus neige garantis en hiver",
    ],
    memberOf: [
      {
        "@type": "Organization",
        name: "Association des Taxis de Genève",
      },
    ],
    knowsAbout: [
      "Transport VIP",
      "Transferts aéroport internationaux",
      "Stations de ski des Alpes",
      "Région du Grand Genève",
      "Transport professionnel",
    ],
    serviceArea: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: "46.23517",
        longitude: "6.08158",
      },
      geoRadius: "300000",
    },
    availableService: {
      "@type": "Service",
      hoursAvailable:
        "8h-21h en service régulier, disponible en dehors de ces heures sur réservation",
    },
    sameAs: [
      "https://g.co/kgs/pB12qNA",
      "https://www.facebook.com/NedTaxiGeneve",
      "https://www.instagram.com/ned_taxi",
      "https://t.me/ned_taxi_geneve",
      "https://www.local.ch/fr/d/meyrin/1217/chauffeur-service/ned-taxi-geneve-KJBfPeYJkasfi0jWu9XfYw",
    ],
  };
}

/**
 * Génère les données structurées JSON-LD pour l'Organisation.
 * (Utilisé en complément ou alternative selon le contexte de la page).
 */
export function getJsonLdOrganization(
  meta: SiteMeta | null,
): Record<string, unknown> | null {
  if (!meta?.siteUrl) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: meta.title,
    url: meta.siteUrl,
    logo: meta.siteUrl + meta.image,
    sameAs: [
      "https://g.co/kgs/pB12qNA",
      "https://www.facebook.com/NedTaxiGeneve",
      "https://www.instagram.com/ned_taxi",
      "https://t.me/ned_taxi_geneve",
      "https://www.local.ch/fr/d/meyrin/1217/chauffeur-service/ned-taxi-geneve-KJBfPeYJkasfi0jWu9XfYw",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+41 76 616 97 74",
      contactType: "customer service",
      email: "nedtaxigeneve@gmail.com",
      areaServed: "Genève",
      availableLanguage: ["fr", "en", "sr", "pt", "de", "hr", "cnr", "bs"],
    },
  };
}

interface BreadcrumbLabels {
  home: string;
  destinations: string;
  contact: string;
  prices: string;
}

const defaultBreadcrumbLabels: Record<string, BreadcrumbLabels> = {
  fr: {
    home: "Accueil",
    destinations: "Destinations",
    contact: "Contact",
    prices: "Prix",
  },
  en: {
    home: "Home",
    destinations: "Destinations",
    contact: "Contact",
    prices: "Price",
  },
  de: {
    home: "Startseite",
    destinations: "Ziele",
    contact: "Kontakt",
    prices: "Preise",
  },
};

/**
 * Génère le fil d'Ariane (BreadcrumbList) pour le SEO.
 * Permet aux moteurs de recherche de comprendre la structure hiérarchique du site.
 */
export function getJsonLdBreadcrumb(
  pathname: string,
  lang: string,
  siteUrl: string,
  labels: Partial<BreadcrumbLabels> = {},
): Record<string, unknown> | null {
  if (!pathname || !siteUrl) return null;
  const resolvedLabels = {
    ...(defaultBreadcrumbLabels[lang] ?? defaultBreadcrumbLabels["fr"]),
    ...labels,
  } as BreadcrumbLabels;

  const items: Record<string, unknown>[] = [];
  let position = 1;
  items.push({
    "@type": "ListItem",
    position: position++,
    name: resolvedLabels.home,
    item: siteUrl + (lang === "fr" ? "/" : `/${lang}/`),
  });
  const segments = pathname.split("/").filter(Boolean);
  if (segments.includes("destinations")) {
    items.push({
      "@type": "ListItem",
      position: position++,
      name: resolvedLabels.destinations,
      item:
        siteUrl + (lang === "fr" ? "/destinations" : `/${lang}/destinations`),
    });
    const destIndex = segments.indexOf("destinations");
    const slug = segments[destIndex + 1];
    if (slug) {
      items.push({
        "@type": "ListItem",
        position: position++,
        name: slug.replace(/-/g, " "),
        item:
          siteUrl +
          (lang === "fr"
            ? `/destinations/${slug}`
            : `/${lang}/destinations/${slug}`),
      });
    }
  }
  if (segments.includes("contact")) {
    items.push({
      "@type": "ListItem",
      position: position++,
      name: resolvedLabels.contact,
      item: siteUrl + (lang === "fr" ? "/contact" : `/${lang}/contact`),
    });
  }
  if (segments.includes("prix")) {
    items.push({
      "@type": "ListItem",
      position: position++,
      name: resolvedLabels.prices,
      item: siteUrl + (lang === "fr" ? "/prix" : `/${lang}/prix`),
    });
  }
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items,
  };
}

/**
 * Génère les données structurées pour une page FAQ.
 * Transforme les données de `faqData` en format Schema.org.
 */
export function getJsonLdFAQ(lang: string): Record<string, unknown> | null {
  if (
    !lang ||
    !SUPPORTED_LANGS.includes(lang as (typeof SUPPORTED_LANGS)[number])
  ) {
    return null;
  }
  const faqList = faqData[lang as keyof typeof faqData];
  if (!Array.isArray(faqList)) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqList.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/**
 * Génère les données structurées Product pour une destination spécifique.
 * Utilise AggregateOffer pour présenter une fourchette de prix (low/high).
 */
export function getJsonLdProduct(
  destination: Destination | undefined,
  lang: string,
  siteUrl: string,
): Record<string, unknown> | null {
  if (!destination || !siteUrl) return null;

  const currentLang = (
    SUPPORTED_LANGS.includes(lang as Lang) ? lang : "fr"
  ) as Lang;

  const name =
    destination.titles?.[currentLang] ?? destination.titles?.fr ?? "Transfert";

  const description =
    destination.seo?.[currentLang]?.description ??
    destination.description?.[currentLang] ??
    destination.seo?.fr?.description ??
    destination.description?.fr ??
    `Transfert privé de Genève à ${name}. Pneus neige garantis et transport de skis inclus.`;

  const { lowPrice, highPrice } = getDestinationPrice(destination.slug);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `Transfert Genève - ${name}`,
    description: description,
    image: destination.img ? `${siteUrl}${destination.img}` : undefined,
    brand: {
      "@type": "Brand",
      name: "Ned Taxi Genève",
    },
    offers: {
      "@type": "AggregateOffer",
      url: `${siteUrl}/${lang === "fr" ? "" : lang + "/"}destinations/${destination.slug}`,
      priceCurrency: "CHF",
      lowPrice: lowPrice,
      highPrice: highPrice,
      offerCount: "1",
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
    },
    sku: `TRANSFER-${destination.slug.toUpperCase()}`,
  };
}

