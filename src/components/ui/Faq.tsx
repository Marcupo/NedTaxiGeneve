import React from "react";
import { useTranslation } from "react-i18next";
import { faqData, type FAQItem } from "../../data/faqData";
import { useCurrentLang } from "../../hooks/useCurrentLang";

const Faq: React.FC = () => {
  const { t } = useTranslation();
  const { lang } = useCurrentLang();

  const data: FAQItem[] = faqData[lang];

  return (
    <div className="my-12 max-w-screen-xl mx-auto px-5">
      <div className="flex flex-col items-center">
        <h2 className="font-semibold text-3xl md:text-4xl mt-5 text-gray-800 dark:text-white">

          {t("freqQuestion")}
        </h2>
        <p className="text-xl mt-3 lg:px-48">

          {t("faqIntro")}
        </p>
      </div>
      <div className="grid divide-y max-w-xl mx-auto mt-8">
        {data.map((item, index) => (
          <div className="py-5" key={index}>
            <details className="group">
              <summary className="flex items-center font-medium cursor-pointer list-none">
                <h3 className="mt-3 grow text-base font-medium text-gray-800 dark:text-white">
                  {item.question}
                </h3>
                <span className="ml-auto transition group-open:rotate-180 duration-500">
                  <svg
                    fill="none"
                    height="24"
                    shapeRendering="geometricPrecision"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                    width="24"
                  >
                    <path d="M6 9l6 6 6-6"></path>
                  </svg>
                </span>
              </summary>
              <p className="mt-3">{item.answer}</p>
            </details>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Faq;
