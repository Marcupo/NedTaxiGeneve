import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaTelegram,
} from "react-icons/fa";
import SEO from "../components/SEO";
import { getSiteMetadata } from "../hooks/get-site-metadata";
import { useCurrentLang } from "../hooks/useCurrentLang";

const NotFound: React.FC = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const { lang, langPrefix } = useCurrentLang();
  const siteMetadata = getSiteMetadata(lang);

  // Mise à jour de secours du titre (si SEO component ne s'hydrate pas assez vite)
  useEffect(() => {
    document.title = t("seo.notFoundTitle") || "404 - Page Introuvable";
  }, [t]);

  return (
    <SEO
      title={t("seo.notFoundTitle") || "404"}
      description={t("seo.notFoundDescription") || "Page not found"}
      noIndex={true}
      pathname={location.pathname}
    >
      <section className="container mx-auto flex flex-col items-center justify-center min-h-[70vh] px-6 py-24 text-center">
        {/* Animated 404 Heading */}
        <h1 className="text-9xl font-extrabold text-blue-700 dark:text-blue-500 mb-8 animate-bounce">
          404
        </h1>

        {/* Localized Heading & Message */}
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
          {t("notFound.heading")}
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-lg">
          {t("notFound.message")}
        </p>

        {/* CTA Button */}
        <Link
          to={langPrefix || "/"}
          className="inline-flex items-center px-8 py-4 text-lg font-medium text-white bg-blue-700 rounded-full hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-900 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
        >
          {t("notFound.homeButton")}
        </Link>

        {/* Social Links */}
        <div className="mt-16 text-center">
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-4">
            {t("notFound.followUs")}
          </p>
          <div className="flex justify-center space-x-6">
            {siteMetadata.instagram && (
              <a
                href={siteMetadata.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-pink-600 transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram size={32} />
              </a>
            )}
            {siteMetadata.facebook && (
              <a
                href={siteMetadata.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-blue-600 transition-colors"
                aria-label="Facebook"
              >
                <FaFacebook size={32} />
              </a>
            )}
            {siteMetadata.telegram && (
              <a
                href={siteMetadata.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-blue-400 transition-colors"
                aria-label="Telegram"
              >
                <FaTelegram size={32} />
              </a>
            )}
            {siteMetadata.linkedin && (
              <a
                href={siteMetadata.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-blue-700 transition-colors"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={32} />
              </a>
            )}
          </div>
        </div>
      </section>
    </SEO>
  );
};

export default NotFound;
