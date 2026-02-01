import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Logos from "./Logos";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { SUPPORTED_LANGS } from "../../constants/languages";
import LanguageSelector from "./LanguageSelector";
import TaxiIcon from "./TaxiIcon";
import { useCurrentLang } from "../../hooks/useCurrentLang";

const Footer: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const { lang, langPrefix } = useCurrentLang();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLanguageChange = (code: string): void => {
    const currentPath = location.pathname;
    const segments = currentPath.split("/");

    const base = segments[1];
    const rest = segments.slice(2).join("/");
    const isLang = SUPPORTED_LANGS.includes(
      base as (typeof SUPPORTED_LANGS)[number],
    );

    let newPath = "";

    if (code === "fr") {
      newPath = isLang ? `/${rest}` : currentPath; // Suppression du préfixe /fr/ par défaut
    } else {
      newPath = `/${code}${isLang ? `/${rest}` : currentPath}`;
    }

    void i18n.changeLanguage(code);
    navigate(newPath + location.search + location.hash);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setIsOpen(false);
  };

  const handleToggleMenu = (): void => {
    setIsOpen((prev) => !prev);
  };

  return (
    <footer className="bg-white text-neutral-800 dark:bg-zinc-950 dark:text-neutral-200 lg:text-left">
      {/* Zone supérieure : Sélecteur de langue et réseaux sociaux */}
      <div className="md:flex items-center border-b-2 border-neutral-200 p-6 dark:border-neutral-500">
        <div className="md:grow md:m-0 hidden md:text-left md:block">
          <LanguageSelector
            lang={lang}
            isOpen={isOpen}
            onToggle={handleToggleMenu}
            onChange={handleLanguageChange}
          />
        </div>
        <div className="md:flex md:ml-auto">
          <div className="mr-12 hidden md:block">
            <span>{t("socialConnect")}</span>
          </div>
          <Logos />
        </div>
      </div>
      {/* Section principale : Navigation et informations */}
      <div className="mx-6 py-4 md:py-8 md:text-left text-center">
        <div className="grid-1 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Présentation de l'entreprise */}
          <div className="hidden md:block">
            <p className="mb-4 flex items-center font-semibold uppercase">
              {t("compagnyName")}
            </p>
            <p>{t("compagnyDesc")}</p>
          </div>
          {/* Liens de navigation site */}
          <div>
            <p className="mb-4 font-semibold uppercase">
              {t("compagnyShortName")}
            </p>
            <Link title={t("linkHome")} to={langPrefix || "/"}>
              <p className="mb-4">{t("home")}</p>
            </Link>
            <Link title={t("linkInfo")} to={`${langPrefix}/informations`}>
              <p className="mb-4">{t("moreInfo")}</p>
            </Link>
            <Link
              title={t("linkDestinationTitle")}
              to={`${langPrefix}/destinations`}
            >
              <p className="mb-4">{t("dests")}</p>
            </Link>
            <Link title={t("linkPrices")} to={`${langPrefix}/prix`}>
              <p className="mb-4">{t("prices")}</p>
            </Link>
            <Link title={t("linkContact")} to={`${langPrefix}/contact`}>
              <p>{t("contact")}</p>
            </Link>
          </div>
          {/* Accès rapide aux destinations populaires */}
          <div>
            <Link
              title={t("linkDestinationTitle")}
              to={`${langPrefix}/destinations`}
            >
              <p className="mb-4 font-semibold uppercase">{t("likedDests")}</p>
            </Link>
            <Link
              title={t("linkMorgins")}
              to={`${langPrefix}/destinations/morgins`}
            >
              <p className="mb-4">{t("morgins")}</p>
            </Link>
            <Link
              title={t("linkCransMontana")}
              to={`${langPrefix}/destinations/crans-montana`}
            >
              <p className="mb-4">{t("cransMontana")}</p>
            </Link>
            <Link
              title={t("linkZermatt")}
              to={`${langPrefix}/destinations/zermatt`}
            >
              <p className="mb-4">{t("zermatt")}</p>
            </Link>
            <Link
              title={t("linkFlaine")}
              to={`${langPrefix}/destinations/flaine`}
            >
              <p className="mb-4">{t("flaine")}</p>
            </Link>
            <Link
              title={t("linkPlagne")}
              to={`${langPrefix}/destinations/la-plagne`}
            >
              <p>{t("plagne")}</p>
            </Link>
          </div>
          {/* Coordonnées et microformats (vCard) */}
          <div className="vcard">
            <Link title={t("linkContact")} to={`${langPrefix}/contact`}>
              <p className="mb-4 font-semibold uppercase">Contact</p>
            </Link>
            <p className="mb-4 items-center fn org">{t("compagnyName")}</p>
            <div className="mb-4 items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="mr-3 h-5 w-5 inline-block"
                role="img"
              >
                <title>{t("place")}</title>
                <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
                <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
              </svg>
              <p className="inline-flex adr">
                <span className="region">{t("compagnyRegion")}</span>,&nbsp;
                <span className="locality">{t("compagnylocality")}</span>&nbsp;
                <span className="postal-code">{t("compagnypostal-code")}</span>
                ,&nbsp;
                <span className="country-name">{t("compagnyCountry")}</span>
              </p>
            </div>
            <a
              title={t("linkMail")}
              href="mailto:nedtaxigeneve@gmail.com"
              aria-label={t("linkMail")}
            >
              <p className="mb-4 items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="mr-3 h-5 w-5 inline-block"
                  role="img"
                >
                  <title>{t("mailAdrss")}</title>
                  <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
                  <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
                </svg>
                <span className="email">{t("compagnyMail")}</span>
              </p>
            </a>
            <a
              title={t("linkPhone")}
              href="tel:+41766169774"
              aria-label={t("linkPhone")}
            >
              <p className="mb-4 items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="mr-3 h-5 w-5 inline-block"
                  role="img"
                >
                  <title>{t("phone")}</title>
                  <path
                    fillRule="evenodd"
                    d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="tel">{t("compagnyPhone")}</span>
              </p>
            </a>
            <Link
              title={t("linkReserveTitle")}
              to={`${langPrefix}/contact#reserveForm`}
              className="mr-2 items-center inline-flex rounded-full border-2 border-neutral-950 dark:border-neutral-50 px-1 xs:px-4 text-sm xs:text-lg uppercase transition duration-150 ease-in-out dark:hover:border-neutral-100 hover:bg-neutral-500/10 dark:focus:border-neutral-100 dark:focus:text-neutral-100 focus:outline-none focus:ring-4 dark:active:border-neutral-200 dark:active:text-neutral-200 dark:hover:bg-neutral-100/10"
            >
              <TaxiIcon className="h-10 w-10 mr-2 block fill-current stroke-current" />
              {t("reserve")}
            </Link>
          </div>
        </div>
      </div>
      {/* Version Mobile : Sélecteur de langue */}
      <div className="md:hidden mt-4 text-center">
        <LanguageSelector
          lang={lang}
          isOpen={isOpen}
          onToggle={handleToggleMenu}
          onChange={handleLanguageChange}
        />
      </div>
      <div className="p-4 text-center bg-slate-100 dark:bg-zinc-900">
        <p>{t("copyright")}</p>
      </div>
    </footer>
  );
};

export default Footer;
