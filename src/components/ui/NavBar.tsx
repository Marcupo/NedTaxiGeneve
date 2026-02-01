import React, { useState, useEffect, useId } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useTheme } from "../../context/ThemeContext";
import { useCurrentLang } from "../../hooks/useCurrentLang";
import TaxiIcon from "./TaxiIcon";

const NavBar: React.FC = () => {
  const { t } = useTranslation();
  const { langPrefix } = useCurrentLang();
  const [isOpen, setIsOpen] = useState(false);

  const { pathname } = useLocation();

  useEffect(() => {
    // Fermeture automatique du menu mobile lors de la navigation (changement de route)
    const closeMenu = (): void => {
      setIsOpen(false);
    };
    closeMenu();
  }, [pathname]);

  const handleToggleMenu = (): void => {
    setIsOpen((prev) => !prev);
  };

  const { isDark, toggleTheme } = useTheme();
  const desktopToggleId = useId();
  const mobileToggleId = useId();

  return (
    <nav className="fixed w-full z-20 top-0 left-0 border-b text-neutral-800 dark:text-neutral-200 bg-white text-center dark:bg-zinc-950 border-gray-200 dark:border-gray-600">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto px-2">
        {/* Identité visuelle (Logo) */}
        <Link title={t("linkHome")} to={langPrefix || "/"}>
          <img
            src="/logo.webp"
            alt={t("altLogo")}
            title={t("titleLogo")}
            className="m-4 h-16 w-32"
            loading="eager"
            width={256}
            height={126}
          />
        </Link>
        <div className="flex smm:order-2 mr-4 mt-8">
          {/* Bascule de thème (Dark/Light mode) - Desktop */}
          <div className="pt-5 pr-5 xl:pr-9 hidden sm:block">
            <input
              type="checkbox"
              id={desktopToggleId}
              className="sr-only"
              checked={isDark}
              onChange={toggleTheme}
            />
            <label className="cursor-pointer" htmlFor={desktopToggleId}>
              {/* Icône Soleil (Mode Clair) */}
              <svg
                className="dark:hidden"
                width="16"
                height="16"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
              >
                <title>{t("whiteMode")}</title>
                <path
                  className="fill-zinc-800"
                  d="M7 0h2v2H7zM12.88 1.637l1.414 1.415-1.415 1.413-1.413-1.414zM14 7h2v2h-2zM12.95 14.433l-1.414-1.413 1.413-1.415 1.415 1.414zM7 14h2v2H7zM2.98 14.364l-1.413-1.415 1.414-1.414 1.414 1.415zM0 7h2v2H0zM3.05 1.706 4.463 3.12 3.05 4.535 1.636 3.12z"
                />
                <path
                  className="fill-zinc-900"
                  d="M8 4C5.8 4 4 5.8 4 8s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4Z"
                />
              </svg>
              {/* Icône Lune (Mode Sombre) */}
              <svg
                className="hidden dark:block"
                width="16"
                height="16"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
              >
                <title>{t("darkMode")}</title>
                <path
                  className="fill-slate-100"
                  d="M6.2 1C3.2 1.8 1 4.6 1 7.9 1 11.8 4.2 15 8.1 15c3.3 0 6-2.2 6.9-5.2C9.7 11.2 4.8 6.3 6.2 1Z"
                />
                <path
                  className="fill-slate-200"
                  d="M12.5 5a.625.625 0 0 1-.625-.625 1.252 1.252 0 0 0-1.25-1.25.625.625 0 1 1 0-1.25 1.252 1.252 0 0 0 1.25-1.25.625.625 0 1 1 1.25 0c.001.69.56 1.249 1.25 1.25a.625.625 0 1 1 0 1.25c-.69.001-1.249.56-1.25 1.25A.625.625 0 0 1 12.5 5Z"
                />
              </svg>
              <span className="sr-only">{t("toggleMode")}</span>
            </label>
          </div>
          {/* Call-to-Action : Réservation */}
          <Link
            title={t("linkReserveTitle")}
            to={`${langPrefix}/contact#reserveForm`}
            className="hidden xss:inline-flex mr-2 mt-2 xs:mt-1 sm:mb-8 px-1 xs:px-4 items-center text-sm xs:text-lg uppercase rounded-full border-2 border-neutral-950 dark:border-neutral-50 transition duration-150 ease-in-out dark:hover:border-neutral-100 hover:bg-neutral-500/10 dark:focus:border-neutral-100 dark:focus:text-neutral-100 focus:outline-none focus:ring-4 dark:active:border-neutral-200 dark:active:text-neutral-200 dark:hover:bg-neutral-100/10"
          >
            <TaxiIcon className="h-10 w-10 mr-2 hidden sm:block fill-current stroke-current" />
            {t("reserve")}
          </Link>
          {/* Bouton Menu Burger (Mobile) */}
          <button
            type="button"
            className="mr-0.5 inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg smm:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
            onClick={handleToggleMenu}
            aria-expanded={isOpen ? "true" : "false"}
            aria-controls="navbar-sticky"
            aria-label={t("openMenu")}
          >
            <span className="sr-only">{t("openMenu")}</span>
            <svg
              className="w-6 h-6"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 17 14"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M1 1h15M1 7h15M1 13h15"
              />
            </svg>
          </button>
        </div>
        {/* Liens de navigation principaux */}
        <div
          className={`sm:pl-5 xl:pl-9 smm:visible smm:flex smm:w-auto smm:order-1 w-full mb-5 mx-5 smm:m-0 ${isOpen ? "block" : "hidden"}`}
          id="navbar-sticky"
        >
          <ul className="flex flex-col p-4 smm:p-0 mt-4 font-medium border smm:flex-row smm:space-x-4 xl:space-x-8 smm:mt-0 smm:border-0">
            <li>
              <Link
                title={t("linkHome")}
                to={langPrefix || "/"}
                aria-current={
                  pathname === (langPrefix || "/") ? "page" : undefined
                }
              >
                {t("home")}
              </Link>
            </li>
            <li>
              <Link
                title={t("linkInfo")}
                to={`${langPrefix}/informations`}
                aria-current={
                  pathname === `${langPrefix}/informations` ? "page" : undefined
                }
              >
                {t("moreInfo")}
              </Link>
            </li>
            <li>
              <Link
                title={t("linkDestinationTitle")}
                to={`${langPrefix}/destinations`}
                aria-current={
                  pathname === `${langPrefix}/destinations` ? "page" : undefined
                }
              >
                {t("dests")}
              </Link>
            </li>
            <li>
              <Link
                title={t("linkPrices")}
                to={`${langPrefix}/prix`}
                aria-current={
                  pathname === `${langPrefix}/prix` ? "page" : undefined
                }
              >
                {t("prices")}
              </Link>
            </li>
            <li>
              <Link
                title={t("linkContact")}
                to={`${langPrefix}/contact`}
                aria-current={
                  pathname === `${langPrefix}/contact` ? "page" : undefined
                }
              >
                {t("contact")}
              </Link>
            </li>
            {/* Bascule de thème - Mobile */}
            <li>
              <div className="mt-3 sm:hidden items-center inline-flex">
                <input
                  type="checkbox"
                  id={mobileToggleId}
                  className="sr-only"
                  checked={isDark}
                  onChange={toggleTheme}
                />
                <label className="cursor-pointer" htmlFor={mobileToggleId}>
                  <svg
                    className="dark:hidden"
                    width="16"
                    height="16"
                    xmlns="http://www.w3.org/2000/svg"
                    role="img"
                  >
                    <title>{t("whiteMode")}</title>
                    <path
                      className="fill-zinc-800"
                      d="M7 0h2v2H7zM12.88 1.637l1.414 1.415-1.415 1.413-1.413-1.414zM14 7h2v2h-2zM12.95 14.433l-1.414-1.413 1.413-1.415 1.415 1.414zM7 14h2v2H7zM2.98 14.364l-1.413-1.415 1.414-1.414 1.414 1.415zM0 7h2v2H0zM3.05 1.706 4.463 3.12 3.05 4.535 1.636 3.12z"
                    />
                    <path
                      className="fill-zinc-900"
                      d="M8 4C5.8 4 4 5.8 4 8s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4Z"
                    />
                  </svg>
                  <svg
                    className="hidden dark:block"
                    width="16"
                    height="16"
                    xmlns="http://www.w3.org/2000/svg"
                    role="img"
                  >
                    <title>{t("darkMode")}</title>
                    <path
                      className="fill-slate-100"
                      d="M6.2 1C3.2 1.8 1 4.6 1 7.9 1 11.8 4.2 15 8.1 15c3.3 0 6-2.2 6.9-5.2C9.7 11.2 4.8 6.3 6.2 1Z"
                    />
                    <path
                      className="fill-slate-200"
                      d="M12.5 5a.625.625 0 0 1-.625-.625 1.252 1.252 0 0 0-1.25-1.25.625.625 0 1 1 0-1.25 1.252 1.252 0 0 0 1.25-1.25.625.625 0 1 1 1.25 0c.001.69.56 1.249 1.25 1.25a.625.625 0 1 1 0 1.25c-.69.001-1.249.56-1.25 1.25A.625.625 0 0 1 12.5 5Z"
                    />
                  </svg>
                  <span className="sr-only">{t("toggleMode")}</span>
                </label>
              </div>
            </li>
            {/* CTA Réservation - Mobile */}
            <li>
              <Link
                title={t("linkReserveTitle")}
                to={`${langPrefix}/contact#reserveForm`}
                className="xss:hidden mt-3 items-center inline-flex rounded-full border-2 border-neutral-950 dark:border-neutral-50 px-2 text-sm uppercase transition duration-150 ease-in-out dark:hover:border-neutral-100 hover:bg-neutral-500/10 dark:focus:border-neutral-100 dark:focus:text-neutral-100 focus:outline-none focus:ring-4 dark:active:border-neutral-200 dark:active:text-neutral-200 dark:hover:bg-neutral-100/10"
              >
                <TaxiIcon className="h-10 w-10 mr-2 fill-current stroke-current" />
                {t("reserve")}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
