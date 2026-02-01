import React from "react";
import ReserveForm from "../components/forms/ReserveForm";
import SEO from "../components/SEO";
import { useTranslation } from "react-i18next";
import { useCurrentLang } from "../hooks/useCurrentLang";

const ContactPage: React.FC = () => {
  const { t } = useTranslation();
  const { lang, langPrefix } = useCurrentLang();
  return (
    <>
      <SEO
        title={t("titleContact")}
        description={t("descContact")}
        pathname={`${langPrefix}/contact`}
        language={lang}
      />
      <div className="container px-6 py-12 mx-auto">
        <div>
          <p className="font-medium text-blue-800 dark:text-sky-400">
            {t("p0Contact")}
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-gray-800 md:text-3xl dark:text-white">
            {t("h1Contact")}
          </h1>
          <p className="mt-3">{t("p1Contact")}</p>
        </div>

        <div className="grid grid-cols-1 gap-12 mt-10 lg:grid-cols-3">
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-1">

            <div>
              <div className="flex">
                <h2 className="text-base font-medium text-gray-800 dark:text-white">
                  {t("email")}
                </h2>
                <span className="inline-block mb-2 ml-4 text-blue-500 rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-5 h-5"
                    aria-hidden="true"
                    role="img"
                  >
                    <title>{t("logoMail")}</title>
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                  </svg>
                </span>
              </div>
              <p className="mt-2 text-sm">{t("p2Contact")}</p>
              <a
                title={t("linkMail")}
                href={`mailto:${t("compagnyMail")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 text-sm text-blue-800 dark:text-sky-400"
                aria-label={t("linkMail")}
              >
                {t("compagnyMail")}
              </a>
            </div>


            <div>
              <div className="flex">
                <h2 className="text-base font-medium text-gray-800 dark:text-white">
                  {t("wApp")}
                </h2>
                <span className="inline-block mb-2 ml-4 text-blue-500 rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    role="img"
                  >
                    <title>{t("logoWA")}</title>
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                  </svg>
                </span>
              </div>
              <p className="mt-2 text-sm">{t("p3Contact")}</p>
              <a
                title={t("wApp")}
                href="https://wa.me/message/SHNFDVEPSBABO1"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 text-sm text-blue-800 dark:text-sky-400"
                aria-label={t("wAppContact")}
              >
                {t("wAppContact")}
              </a>
            </div>


            <div>
              <div className="flex">
                <h2 className="text-base font-medium text-gray-800 dark:text-white">
                  {t("phone")}
                </h2>
                <span className="inline-block mb-2 ml-4 text-blue-500 rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-5 h-5"
                    aria-hidden="true"
                    role="img"
                  >
                    <title>{t("phone")}</title>
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                    />
                  </svg>
                </span>
              </div>
              <p className="mt-2 text-sm">{t("p4Contact")}</p>
              <a
                title={t("linkPhone")}
                href="tel:+41766169774"
                className="mt-2 text-sm text-blue-800 dark:text-sky-400"
                aria-label={t("linkPhone")}
              >
                {t("compagnyPhone")}
              </a>
            </div>


            <div>
              <div className="flex">
                <h2 className="text-base font-medium text-gray-800 dark:text-white">
                  {t("telegram")}
                </h2>
                <span className="inline-block mb-2 ml-4 text-blue-500 rounded-full">
                  <svg
                    viewBox="0 0 48 48"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    className="w-5 h-5"
                    aria-hidden="true"
                    role="img"
                  >
                    <title>{t("logoTelegram")}</title>
                    <path d="M40.83,8.48c1.14,0,2,1,1.54,2.86l-5.58,26.3c-.39,1.87-1.52,2.32-3.08,1.45L20.4,29.26a.4.4,0,0,1,0-.65L35.77,14.73c.7-.62-.15-.92-1.07-.36L15.41,26.54a.46.46,0,0,1-.4.05L6.82,24C5,23.47,5,22.22,7.23,21.33L40,8.69a2.16,2.16,0,0,1,.83-.21Z"></path>
                  </svg>
                </span>
              </div>
              <p className="mt-2 text-sm">{t("p5Contact")}</p>
              <a
                title={t("telegram")}
                href="https://t.me/ned_taxi_geneve"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 text-sm text-blue-800 dark:text-sky-400"
                aria-label={t("telegramContact")}
              >
                {t("telegramContact")}
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg lg:col-span-2 h-96 lg:h-auto">
            <iframe
              width="100%"
              height="100%"
              title={t("compagnyName") + " - " + t("compagnyRegion")}
              loading="lazy"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d146797.7850583718!2d6.011079578245705!3d46.25172473453183!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478c63984ddec3e7%3A0x2f929bc424506ae4!2sNed%20Taxi%20Gen%C3%A8ve!5e1!3m2!1sfr!2sch!4v1758304649386!5m2!1sfr!2sch"
              aria-label={t("compagnyName") + " - " + t("compagnyRegion")}
            ></iframe>
          </div>
        </div>
      </div>
      <ReserveForm />
    </>
  );
};

export default ContactPage;
