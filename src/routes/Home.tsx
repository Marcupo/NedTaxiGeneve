import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SEO from "../components/SEO";
import ReviewSVG from "../assets/review.svg";
import { useCurrentLang } from "../hooks/useCurrentLang";

const Home: React.FC = () => {
  const { t } = useTranslation();
  const { lang, langPrefix } = useCurrentLang();
  return (
    <>
      <SEO
        title={t("titleHome")}
        description={t("descHome")}
        pathname={langPrefix || "/"}
        language={lang}
        headChildren={
          <>
            <link
              rel="preload"
              as="image"
              href="/assets/geneva-640.webp"
              type="image/webp"
              media="(max-width: 640px)"
              fetchPriority="high"
            />
            <link
              rel="preload"
              as="image"
              href="/assets/geneva-1920.webp"
              type="image/webp"
              media="(min-width: 1025px)"
              fetchPriority="high"
            />
          </>
        }
      />
      {/* Section Hero : Titre principal et arrière-plan immersif */}
      <article className="relative">
        <div className="absolute inset-0 dark:bg-gray-700 dark:opacity-10 opacity-75">
          <picture>
            <source
              srcSet="/assets/geneva-640.webp"
              media="(max-width: 640px)"
              type="image/webp"
            />
            <source
              srcSet="/assets/geneva-1024.webp"
              media="(max-width: 1024px)"
              type="image/webp"
            />
            <img
              src="/assets/geneva-1920.webp"
              alt={t("altImgGeneva")}
              title={t("titleImgGeneva")}
              className="w-full h-full object-cover"
              loading="eager"
              width={1920}
              height={650}
            />
          </picture>
        </div>
        <div className="px-4 mx-auto max-w-screen-xl text-center py-24 lg:py-56 relative z-10">
          <h1 className="mb-4 text-2xl font-extrabold tracking-tight text-gray-800 dark:text-white md:text-3xl xl:text-4xl">
            {t("h1Home")}
          </h1>
          <h2 className="mb-8 text-lg font-normal text-gray-700 dark:text-gray-300 lg:text-xl sm:px-16 lg:px-48">
            {t("descriptionPageIndex")}
          </h2>
          <div className="flex flex-col space-y-4 sm:flex-row sm:justify-center sm:space-y-0 sm:space-x-4">
            <Link
              to={`${langPrefix}/contact#reserveForm`}
              className="inline-flex justify-center items-center py-3 px-5 text-base font-medium text-center text-white rounded-lg bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-900"
              aria-label={t("linkReserveTitle")}
              title={t("linkReserveTitle")}
            >
              {t("bookNow")}
              <svg
                aria-hidden="true"
                className="ml-2 -mr-1 w-4 h-4"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <title>{t("arrowIcon")}</title>
                <path
                  fillRule="evenodd"
                  d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>
            <Link
              to={`${langPrefix}/destinations`}
              className="inline-flex justify-center items-center py-3 px-5 text-base font-medium text-center text-white rounded-lg hover:bg-gray-100 hover:text-gray-900 focus:ring-4 focus:ring-gray-400"
              aria-label={t("linkDestinationTitle")}
              title={t("linkDestinationTitle")}
            >
              {t("destinations")}
            </Link>
          </div>
        </div>
      </article>

      {/* Présentation des Services Principaux */}
      <article className="container mx-auto flex flex-wrap py-24">
        <h2 className="mx-auto text-2xl font-bold mb-8">{t("h2Index")}</h2>
        <div className="px-4 md:px-40">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {/* Service 1 : Courses Quotidiennes */}
            <div className="p-10 flex flex-col items-center text-center">
              <span className="p-5 rounded-full bg-red-600 text-white">
                <svg
                  className="h-10 w-10"
                  viewBox="0 0 74 74"
                  transform="scale(-1 1)"
                  aria-hidden="true"
                >
                  <title>{t("taxiCar")}</title>
                  <g
                    fill="#FFF"
                    stroke="#040000"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeMiterlimit="10"
                    strokeWidth="3"
                  >
                    <path d="M29 22h25c2 0 3 1 3 2l5 11H21l3-9c1-2 3-4 5-4zM2 51v-4c1-6 6-12 13-12h53c2 0 4 2 4 4v12H2z" />
                    <circle cx="16.5" cy="50" r="7.1" />
                    <circle cx="58.9" cy="50" r="7.1" />
                    <path d="M37 22h11l-1-5h-9zm6 0v13m3 5v2m-5-2v2m-5-2v2m-5-2v2m12 2v2m-4-2v2m-5-2v2" />
                  </g>
                </svg>
              </span>
              <h3 className="text-xl font-medium mt-3">{t("dailyTravel")}</h3>
              <p className="mt-2 text-sm">{t("dailyTravelDesc")}</p>
            </div>
            {/* Service 2 : Transferts Aéroport */}
            <div className="p-10 flex flex-col items-center text-center">
              <span className="p-5 rounded-full bg-orange-600 text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10"
                  viewBox="0 0 32 32"
                  stroke="currentColor"
                  aria-hidden="true"
                  role="img"
                >
                  <title>{t("plane")}</title>
                  <path d="m9.1 30.5-1.3-6.3-6.3-1.4 1.3-2.5 5.8-.3 1.3-1.6 5.3-5.3-11-5.4L7 4.9l14 2.5 4.9-5c.5-.6 1.5-.9 2.6-.9.8 0 1.4.2 1.4.2h.3l.1.3c.5 1.6.2 3.3-.7 4.2l-5 5L27.2 25l-2.8 2.8-5.3-11-5 5-2 2-.4 5.3L9 30.5zm-6-8.4 5.6 1.2 1.2 5.5.7-.3.4-5.3.1-.1 2.2-2 6-6 5.3 11 1.4-1.4-2.5-13.9L29 5.5c.4-.5.7-1.6.5-2.8a6 6 0 0 0-1-.1c-.5 0-1.3.1-1.8.6l-5.3 5.3-14-2.4L6 7.4l11 5.4-6.3 6.3-1.4 1.7-.2.2-5.7.4-.3.7z" />
                </svg>
              </span>
              <h3 className="text-xl font-medium mt-3">
                {t("airportTransfers")}
              </h3>
              <p className="mt-2 text-sm">{t("airportTransfersDesc")}</p>
            </div>
            {/* Service 3 : Transports Internationaux */}
            <div className="p-10 flex flex-col items-center text-center">
              <span className="p-5 rounded-full bg-yellow-500 text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10"
                  viewBox="0 0 64 64"
                  aria-hidden="true"
                  role="img"
                >
                  <title>{t("internationalDesc")}</title>
                  <path d="M32 2A30 30 0 0 0 2 32v.1A29.9 29.9 0 0 0 31.8 62h.2a30 30 0 0 0 0-60m28 30a28 28 0 0 1-.9 7c-.2-.2-1 .5-1-.5-.3-1.2-1.7-2-2.4-1.5s-2.9 2.3-3 3.4c-.1 1-1 2.3-1.4 1.4-.5-.9-1.7-3.7-1.7-4.5 0-.7-.6.3-1.5-1.2-1-1.5-2.6-.2-4-1l-3.5-2c-.7-.3 1.3 3 1.6 2.5.3-.4 1.3.4 1.6.4s1.2.7.7 1.4-5.3 3.6-5.8 2.8c-.4-.7-3.2-6.5-3.7-6.2-.5.4 3 6.4 3.5 6.8.6.4 2.4 0 3.2-.3.9-.4-1.7 4.1-2.8 4.7-1.2.5-2 2.1-1.6 2.9.5.7.5 3.5-.5 4-1 .3-1.3.9-1 1.6.3.7-.8 1.8-1.2 2.6-.5.7-2.4 2.3-2.5 2.7-.2.4-2.5.3-3.4.3-.9 0-.2-1.1-.3-2-.1-1-.9-2-.9-2.4 0-.5-.3-1.6-.6-2.1-.4-.6-.5-1.6-.1-2.2.3-.5.6-2.2-.1-3-.8-.7-1.6-2-1-3 .5-1-.7-1-1.7-1.4-1-.5-3 .2-4.1.3-1.1.2-2.2-.3-2.5-.8-.3-.5-1-1.8-1.7-2.2-.7-.3-.3-1.7.1-2.2.5-.5-.4-1.5 0-2 .5-.4.7-2 1.6-2.3.8-.3.7-.5.7-1.3s1-.8 1-1.3c.3-.4.7-.6 1.7-.6s2.6-.6 3.3-.7 2.1-.5 2 .3c0 .7 0 1.5.4 1.5.5 0 1.2.3 2 .8s.9.1 1-.4 1.2-.4 2.3.2 2.8.1 3.3 0c.5 0 .7-1.5.5-2 0-.5-.9.2-1.4-.1-.5-.3-1.2 0-1.7-.4s-.6-1.5 0-1.5.9-.2 1.2-.6c.4-.4 1.7-.7 2.2-.3.5.4 1.2.7 1.7.3.4-.5-1-1.4-1.2-1.6-.3-.3 0-1-.4-1-.2 0-.5.1-.3.5.1.4-.9 1-1 .6-.2-.3-.5-1-.9-1s-.9 1.8-1 2c0 .3-.6.8-1.2.8-.5 0-.5.7-.3 1 .3.2.1 1.4-.4 1.5-.5 0-.7-.1-.8-.6 0-.4-.6-.4-.6-1.3s-.6-1.4-1-1.8-1.3-1.7-1.7-1.1 1.3 1.7 1.8 2c.4.4.3 1 0 1.2s-.6 1.5-.9 1.6c-.2 0-.5-.4-.5-.4-.4-.2.6-.7.7-.9.2-.2-1.6-2-2-2.4s-1.7.4-2.3 0c-.7-.2-1.6 1.3-1.7 2.2 0 .8-1.1 1-2 1-1 0-1.7-.6-1.4-1.4.4-.7-.1-1.9.4-2 .6 0 2.2 0 2.5-.8.3-1-1.5-1.7-.8-1.9.7-.1 1.8-1.2 2.6-1.9.8-.6 1-1.4 1.6-1.5.7 0-.1-1.4.5-1.8.6-.3.8 1.5 1.3 1.5s1.4-.2 2.2.2 1-.4 1.4-1.4c.3-1 1-1.6 2.7-2.4 1.6-.8-1.9.2-2.5-.6-.6-.8.2-2.5.6-3.8.4-1.2-1.2 1.3-2.1 2.6-.9 1.2.2 1.8.1 2.7 0 .8-1.5 1.9-1.5 1.9-.6 0-.5-1.2-.8-1.8-.4-.5-1-.3-1.8.4-.9.6-1-1.6-1.2-2.4-.2-1 1.5-2 2.2-2.6.8-.6 2.1-3.5 3.5-5.7 1.5-2.3 3.6-1.2 4.1-.3.6.9 2 .3 3.4 2 1.3 1.5-.4 2.3-1.9 1.6-1.5-.6.3 1.6 1.2 2.2.9.7 1.4-1.4 1.7-1.9.3-.4 1.5-.2 2.4-1.5.9-1.3 2.8-1 4-.9 1.1.2.8-.7.1-1.4-.5-.5.6 0 1.8.6A28 28 0 0 1 60 32m-40-9.5c-.2-.3.3-1.4.5-1.7.3-.3-.6-.2-.6.2 0 .5-.3 1.2-.9 1.4s-1.2.1-.8-.4c.3-.5 0-1-.3-1.4-.2-.5 1.4-.8 1.7-1.1.3-.3-.5-.5-.5-1 0-.4.2-.8.5-.8.4 0 .7-.3 1-.3.8 0 .6 2 .9 2.7.3.7 1.2 1.4 1.1 2 0 .5-.2.9-.9.7-.6-.2-1.7.8-2 .6-.5-.1.6-.7.3-1m-5.7-11.1c.8.4 1.5-.3 2-.5.7-.2 1 2.2.4 2-.6 0-1.3 1.4-2.3 1.3-.9-.1-.5-.7-1.5-1.7l-.3-.5.6-.7h1.1m25 40.2c.7-.1.5-1.5 1.2-1.6 1.4-.2 0 3.8-.5 5-.5 1-.7 1-1.2.3s-.4-1.8 0-2.3c.3-.6-.3-1.2.4-1.4" />
                </svg>
              </span>
              <h3 className="text-xl font-medium mt-3">
                {t("internationalTransport")}
              </h3>
              <p className="mt-2 text-sm">{t("internationalTransportDesc")}</p>
            </div>
            {/* Service 4 : Transferts Ski */}
            <div className="p-10 flex flex-col items-center text-center">
              <span className="p-5 rounded-full bg-lime-500 text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                  role="img"
                >
                  <title>{t("upArrow")}</title>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  />
                </svg>
              </span>
              <h3 className="text-xl font-medium mt-3">
                {t("skiResortTitle")}
              </h3>
              <p className="mt-2 text-sm">{t("skiResortService")}</p>
            </div>
            {/* Service 5 : Transport Personnalisé */}
            <div className="p-10 flex flex-col items-center text-center">
              <span className="p-5 rounded-full bg-teal-500 text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                  role="img"
                >
                  <title>{t("checklistTitle")}</title>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                  />
                </svg>
              </span>
              <h3 className="text-xl font-medium mt-3">
                {t("miscTransportTitle")}
              </h3>
              <p className="mt-2 text-sm">{t("miscTransportDescription")}</p>
            </div>
            {/* Service 6 : Garantie Prix */}
            <div className="p-10 flex flex-col items-center text-center">
              <span className="p-5 rounded-full bg-indigo-500 text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                  role="img"
                >
                  <title>{t("shield")}</title>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </span>
              <h3 className="text-xl font-medium mt-3">
                {t("bestPriceGuarantee")}
              </h3>
              <p className="mt-2 text-sm">{t("bestPriceGuaranteeDesc")}</p>
            </div>
            {/* Call-to-Action : Voir toutes les destinations */}
            <Link
              to={`${langPrefix}/destinations`}
              className="mx-auto col-span-full inline-flex justify-center items-center py-3 px-5 text-base font-medium text-center text-white rounded-lg bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-900"
              aria-label={t("linkDestinationTitle")}
            >
              {t("destinations")}
              <svg
                aria-hidden="true"
                className="ml-2 -mr-1 w-4 h-4"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <title>{t("arrowIcon")}</title>
                <path
                  fillRule="evenodd"
                  d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>
          </div>
        </div>
      </article>

      {/* Section 'Pourquoi Nous Choisir' (Arguments de vente) */}
      <article className="leading-relaxed container px-4 md:py-16 py-8 mx-auto flex flex-wrap">
        <h2 className="font-medium sm:text-6xl text-4xl mb-4">
          {t("whyNedh2")}
        </h2>
        <p className="md:text-lg mt-2">{t("whyNedp1")}</p>

        <h3 className="font-medium sm:text-4xl text-2xl my-2">
          {t("whyNedh3_1")}
        </h3>
        <p className="md:text-lg mt-2">{t("whyNedp2")}</p>

        <h3 className="font-medium sm:text-4xl text-2xl my-2">
          {t("whyNedh3_2")}
        </h3>
        <p className="md:text-lg mt-2">{t("whyNedp3")}</p>

        <h3 className="font-medium sm:text-4xl text-2xl my-2">
          {t("whyNedh3_3")}
        </h3>
        <p className="md:text-lg mt-2">{t("whyNedp4")}</p>

        <h3 className="font-medium sm:text-4xl text-2xl my-2">
          {t("whyNedh3_4")}
        </h3>
        <p className="md:text-lg mt-2">{t("whyNedp5")}</p>

        <h3 className="font-medium sm:text-4xl text-2xl my-2">
          {t("whyNedh3_5")}
        </h3>
        <p className="md:text-lg mt-2">{t("whyNedp6")}</p>

        <h3 className="font-medium sm:text-4xl text-2xl my-2">
          {t("whyNedh3_6")}
        </h3>
        <p className="md:text-lg mt-2">{t("whyNedp7")}</p>
      </article>

      {/* Preuve Sociale : Avis Clients et Statistiques */}
      <article className="container px-4 md:py-16 py-8 mx-auto flex flex-wrap">
        <h2 className="font-medium sm:text-6xl text-4xl mb-2">
          {t("customerReviewTitle")}
        </h2>
        <div className="container px-5 pb-12 mx-auto flex flex-wrap">
          <div className="flex flex-wrap -mx-4 mt-4 mb-auto lg:w-1/2 w-full content-start">
            <div className="w-full sm:p-4 px-4 mb-6">
              <p className="md:text-xl mb-2 text-justify">
                {t("customerReviewDesc")}
              </p>
              <div className="leading-relaxed font-bold">
                {t("customerName")}
              </div>
            </div>
            <div className="p-4 md:w-1/4 w-1/2">
              <p className="font-medium text-3xl">{t("clientCount")}</p>
              <h3 className="leading-relaxed">{t("customers")}</h3>
            </div>
            <div className="p-4 md:w-1/4 w-1/2">
              <p className="font-medium text-3xl">{t("kilometersTraveled")}</p>
              <h3 className="leading-relaxed">{t("km")}</h3>
            </div>
            <div className="p-4 md:w-1/4 w-1/2">
              <p className="font-medium text-3xl">{t("yearsOfExperience")}</p>
              <h3 className="leading-relaxed">{t("yearExperience")}</h3>
            </div>
            <div className="p-4 md:w-1/4 w-1/2">
              <p className="font-medium text-3xl">{t("averageRating")}</p>
              <h3 className="leading-relaxed">{t("averageRatingTitle")}</h3>
            </div>
          </div>
          <div className="hidden lg:block w-1/2 rounded-lg overflow-hidden">
            <img
              src={ReviewSVG}
              alt={t("altReview")}
              title={t("titleReview")}
              className="object-cover object-center h-full w-full"
              loading="lazy"
              style={{ minHeight: 280 }}
              width={225}
              height={150}
            />
          </div>
        </div>
      </article>
    </>
  );
};

export default Home;
