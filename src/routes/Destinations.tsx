import React from "react";
import SEO from "../components/SEO";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import destinationsData from "../data/destinations";
import { useCurrentLang } from "../hooks/useCurrentLang";

const DestinationsPage: React.FC = () => {
  const { t } = useTranslation();
  const { lang, langPrefix } = useCurrentLang();

  return (
    <>
      <SEO
        title={t("titleDests")}
        description={t("descDests")}
        pathname={`${langPrefix}/destinations`}
        language={lang}
      />
      <div className="container flex-wrap py-10 text-justify mx-auto px-4">
        <h1 className="mb-4 text-center text-2xl smm:text-3xl font-semibold text-gray-800 dark:text-white">
          {t("h1Dest")}
        </h1>
        <p className="smm:w-8/12 mx-auto text-center">{t("pDest")}</p>
        <div className="grid grid-cols-1 gap-8 mt-8 xl:mt-12 xl:gap-12 sm:grid-cols-2 xl:grid-cols-4 lg:grid-cols-3">
          {destinationsData.map((dest) => (
            <Link
              title={`${t("moreInfoOn")}${dest.sujet?.[lang] ?? dest.sujet?.fr ?? ""}`}
              to={`${langPrefix}/destinations/${dest.slug}`}
              key={dest.slug}
              className="md:hover:-translate-y-1 md:hover:scale-110"
              aria-label={`${t("moreInfoOn")}${dest.sujet?.[lang] ?? dest.sujet?.fr ?? ""}`}
            >
              <div>
                <img
                  src={dest.img}
                  alt={`${t("altDests")}${dest.sujet?.[lang] ?? dest.sujet?.fr ?? ""}`}
                  title={
                    dest.titles?.[lang] ??
                    dest.titles?.fr ??
                    dest.sujet?.[lang] ??
                    dest.sujet?.fr
                  }
                  className="w-full h-64 object-cover transition-opacity duration-300 rounded-lg"
                  loading="lazy"
                  decoding="async"
                  width={280}
                  height={256}
                  style={{ aspectRatio: "280 / 256" }}
                />
              </div>
              <h2 className="mt-4 text-xl text-gray-800 dark:text-white">
                {dest.sujet?.[lang] ??
                  dest.titles?.[lang] ??
                  dest.titles?.fr ??
                  dest.sujet?.fr}
              </h2>
              <p className="mt-2">
                {dest.description?.[lang] ?? dest.description?.fr}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default DestinationsPage;
