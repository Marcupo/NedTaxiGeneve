import React, { useMemo } from "react";
import { useParams } from "react-router-dom";
import Markdown from "react-markdown";
import SEO from "../components/SEO";
import Faq from "../components/ui/Faq";
import destinationsData from "../data/destinations";
import type { Lang } from "../types/destination";
import { getDestinationContent } from "../content/destinations";
import "../styles/destination.css";

const DestinationPage: React.FC = () => {
  const { slug, lng } = useParams();

  const lang: Lang = lng === "en" || lng === "de" ? (lng as Lang) : "fr";

  const dest = useMemo(
    () => destinationsData.find((d) => d.slug === slug),
    [slug],
  );

  const mdContent: string = useMemo(() => {
    if (!dest || !slug) return "# Destination inconnue";
    try {
      return getDestinationContent(lang, slug);
    } catch (e) {
      console.error(e);
      return "# Contenu non disponible";
    }
  }, [dest, lang, slug]);

  const title =
    dest?.seo?.[lang]?.title ??
    dest?.seo?.fr?.title ??
    dest?.titles?.[lang] ??
    dest?.titles?.fr ??
    (dest ? dest.slug : "Destination inconnue");

  const description =
    dest?.seo?.[lang]?.description ??
    dest?.seo?.fr?.description ??
    dest?.description?.[lang] ??
    dest?.description?.fr ??
    "";

  const pathname = dest
    ? lang === "fr"
      ? `/destinations/${dest.slug}`
      : `/${lang}/destinations/${dest.slug}`
    : lang === "fr"
      ? `/destinations/${slug ?? ""}`
      : `/${lang}/destinations/${slug ?? ""}`;

  if (!dest) {
    return (
      <>
        <SEO
          title="Destination inconnue"
          description="La destination demandée n'existe pas."
          pathname={pathname}
          noIndex
          language={lang}
        />
        <section className="container mx-auto px-4 py-12">
          <h1 className="text-3xl font-bold mb-4">Destination inconnue</h1>
          <article className="prose max-w-none">
            <Markdown>{mdContent}</Markdown>
          </article>
        </section>
      </>
    );
  }

  return (
    <section className="container mx-auto px-4 py-12">
      <SEO
        title={title}
        description={description}
        pathname={pathname}
        language={lang}
        schemaType="faq"
        destination={dest}
      />

      <div className="dest">
        <h1 className="text-3xl font-bold mb-4">
          {dest.titles?.[lang] ?? dest.titles?.fr}
        </h1>

        {dest.img && (
          <img
            src={dest.img}
            alt={dest.sujet?.[lang] ?? dest.sujet?.fr ?? title}
            title={dest.titles?.[lang] ?? dest.titles?.fr ?? title}
            className="rounded-lg w-full max-w-xl mb-4"
            loading="lazy"
            width={640}
            height={400}
            style={{ aspectRatio: "16 / 10" }}
          />
        )}

        {(dest.sujet?.[lang] ?? dest.sujet?.fr) && (
          <h2 className="text-xl font-medium mb-2">
            {dest.sujet[lang] ?? dest.sujet.fr}
          </h2>
        )}

        {(dest.description?.[lang] ?? dest.description?.fr) && (
          <p className="mb-8">
            {dest.description[lang] ?? dest.description.fr}
          </p>
        )}

        <article className="prose max-w-none">
          <Markdown>{mdContent}</Markdown>
        </article>
      </div>

      <Faq />
    </section>
  );
};

export default DestinationPage;
