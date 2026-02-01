import React from "react";
import SEO from "../components/SEO";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useCurrentLang } from "../hooks/useCurrentLang";

import nedWebp from "../assets/ned.webp";
import insideBackJpg from "../assets/inside_back.webp";

const InformationPage: React.FC = () => {
  const { t } = useTranslation();
  const { lang, langPrefix } = useCurrentLang();

  return (
    <>
      <SEO
        title={t("titleInfo")}
        description={t("descInfo")}
        pathname={`${langPrefix}/informations`}
        language={lang}
      />
      <div className="container px-6 py-10 mx-auto pt-8 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-800 lg:text-5xl dark:text-white">
          {t("h1Info")}
        </h1>
      </div>

      <article className="container mx-auto flex flex-wrap px-5 leading-7">
        <div className="sm:w-1/4 md:h-96 h-96 bg-transparent rounded-[2rem] overflow-hidden">
          <img
            src={nedWebp}
            alt={t("altNed")}
            title={t("titleNed")}
            className="h-full w-full"
            width={410}
            height={528}
            loading="lazy"
            style={{ borderRadius: "2rem", objectFit: "cover" }}
          />
        </div>
        <div className="pt-3 sm:pl-12 sm:w-3/5">
          <h2 className="title-font font-medium sm:text-6xl text-4xl mb-6">
            {t("h2Info")}
          </h2>
          <p className="text-justify">{t("infoP1")}</p>
        </div>
      </article>

      <article className="container px-5 md:py-24 py-16 mx-auto flex flex-wrap">
        <div className="flex flex-wrap lg:w-3/5 smm:w-2/3 content-start sm:pr-10">
          <h2 className="w-full title-font font-medium sm:text-6xl text-4xl mb-3">
            {t("ourData")}
          </h2>
          <h3 className="pt-4 lg:w-1/3 sm:w-1/3 w-1/2">
            <span className="text-3xl">{t("yearsOfExperience")}</span>
            <br />
            {t("yearExperience")}
          </h3>
          <h3 className="pt-4 lg:w-1/3 sm:w-1/3 w-1/2">
            <span className="text-3xl">{t("kilometersTraveled")}</span>
            <br />
            {t("km")}
          </h3>
          <h3 className="pt-4 lg:w-1/3 sm:w-1/3 w-1/2">
            <span className="text-3xl">{t("nbTransportedPeople")}</span>
            <br />
            {t("transportedPeople")}
          </h3>
        </div>
        <div className="hidden lg:w-2/5 smm:w-1/3 smm:block rounded-lg overflow-hidden">
          <img
            src={insideBackJpg}
            alt={t("insideTaxi")}
            title={t("titleInsideTaxi")}
            className="w-full h-full"
            width={860}
            height={440}
            loading="lazy"
            style={{ objectFit: "cover", borderRadius: "1rem" }}
            decoding="async"
          />
        </div>
      </article>

      <article className="container px-5 md:py-12 py-8 mx-auto flex flex-wrap leading-7 text-justify gap-y-3">
        <h2 className="title-font font-medium sm:text-6xl text-4xl mb-2 text-left">
          {t("moreAboutTaxiGeneva")}
        </h2>
        <p>{t("infoP2")}</p>
        <p>{t("infoP3")}</p>
        <p>{t("infoP4")}</p>
        <p>{t("infoP5")}</p>
        <p>{t("infoP6")}</p>
        <p>{t("infoP7")}</p>
        <p>{t("infoP8")}</p>
        <p>
          <a
            title={t("linkGeneva")}
            href="https://fr.wikipedia.org/wiki/Gen%C3%A8ve"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("linkGeneva")}
          >
            {t("infoP9")}
          </a>
        </p>
        <Link
          title={t("linkContact")}
          to={`${langPrefix}/contact#reserveForm`}
          aria-label={t("linkContact")}
        >
          {t("infoP10")}
        </Link>
      </article>
    </>
  );
};

export default InformationPage;
