import React from "react";
import { useTranslation } from "react-i18next";
import SEO from "../components/SEO";
import PriceSimulator from "../components/pricing/PriceSimulator";
import PriceFAQ from "../components/pricing/PriceFAQ";

import { useCurrentLang } from "../hooks/useCurrentLang";

const PrixPage: React.FC = () => {
  const { t } = useTranslation();
  const { lang, langPrefix } = useCurrentLang();

  return (
    <>
      <SEO
        title={t("prices_title")}
        description={t("prices_desc")}
        pathname={`${langPrefix}/prix`}
        language={lang}
      />
      <div className="container mx-auto px-6 py-10">
        <header className="mb-6">
          <p className="font-medium text-blue-800 dark:text-sky-400">
            {t("prices_kicker")}
          </p>
          <h1 className="mt-2 text-2xl md:text-3xl font-semibold dark:text-white">
            {t("prices_h1")}
          </h1>
          <p className="mt-3 max-w-3xl">{t("prices_intro")}</p>
        </header>

        <PriceSimulator />

        <section className="mt-10 text-sm leading-6">
          <h2 className="text-lg font-semibold mb-2">{t("prices_rules_h2")}</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>{t("rules_pickup_km")}</li>
            <li>{t("rules_wait")}</li>
            <li>{t("rules_t2_when")}</li>
            <li>{t("rules_tolls")}</li>
          </ul>
          <p className="opacity-80 mt-3">{t("prices_rules_p")}</p>
        </section>



        <PriceFAQ />
      </div>
    </>
  );
};

export default PrixPage;
