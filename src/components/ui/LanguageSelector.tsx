import React from "react";
import { useTranslation } from "react-i18next";

interface LanguageSelectorProps {
  lang: string;
  isOpen: boolean;
  onToggle: () => void;
  onChange: (code: string) => void;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  lang,
  isOpen,
  onToggle,
  onChange,
}) => {
  const { t } = useTranslation();

  const langLinks = [
    {
      code: "en",
      label: "EN",
      flag: (
        <svg
          className="pl-4 h-6"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 640 480"
          role="img"
          aria-label={t("english")}
        >
          <title>{t("english")}</title>
          <path fill="#012169" d="M0 0h640v480H0z" />
          <path
            fill="#FFF"
            d="m75 0 244 181L562 0h78v62L400 241l240 178v61h-80L320 301 81 480H0v-60l239-178L0 64V0z"
          />
          <path
            fill="#C8102E"
            d="m424 281 216 159v40L369 281zm-184 20 6 35L54 480H0zM640 0v3L391 191l2-44L590 0zM0 0l239 176h-60L0 42z"
          />
          <path fill="#FFF" d="M241 0v480h160V0zM0 160v160h640V160z" />
          <path fill="#C8102E" d="M0 193v96h640v-96zM273 0v480h96V0z" />
        </svg>
      ),
    },
    {
      code: "fr",
      label: "FR",
      flag: (
        <svg
          className="pl-4 h-6"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 640 480"
          role="img"
          aria-label={t("french")}
        >
          <title>{t("french")}</title>
          <path fill="#fff" d="M0 0h640v480H0z" />
          <path fill="#000091" d="M0 0h213v480H0z" />
          <path fill="#e1000f" d="M427 0h213v480H427z" />
        </svg>
      ),
    },
    {
      code: "de",
      label: "DE",
      flag: (
        <svg
          className="pl-4 h-6"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 640 480"
          role="img"
          aria-label={t("german")}
        >
          <title>{t("german")}</title>
          <path fill="#fc0" d="M0 320h640v160H0z" />
          <path fill="#000001" d="M0 0h640v160H0z" />
          <path fill="red" d="M0 160h640v160H0z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="text-left w-24 inline-block bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg dark:bg-zinc-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white">
      <button
        type="button"
        className="w-full text-left p-2.5 flex"
        onClick={onToggle}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls="language-menu"
      >
        {langLinks.find((l) => l.code === lang)?.label ?? "FR"}{" "}
        {langLinks.find((l) => l.code === lang)?.flag ??
          langLinks.find((l) => l.code === "fr")?.flag}
      </button>
      <ul
        id="language-menu"
        role="listbox"
        className={isOpen ? "block" : "hidden"}
      >
        {langLinks
          .filter((l) => l.code !== lang)
          .map((l) => (
            <li key={l.code} className="grow my-2">
              <button
                type="button"
                role="option"
                aria-selected={false}
                className="w-full p-2.5 py-0.5 flex"
                title={`${t("changeLanguage")}${t(l.label.toLowerCase())}`}
                onClick={() => {
                  onChange(l.code);
                }}
              >
                {l.label} {l.flag}
              </button>
            </li>
          ))}
      </ul>
    </div>
  );
};

export default LanguageSelector;
