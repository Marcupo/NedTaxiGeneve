import {
  Outlet,
  Navigate,
  useParams,
  useLocation,
  ScrollRestoration,
} from "react-router-dom";
import NavBar from "./ui/NavBar";
import Footer from "./ui/Footer";
import Loading from "./Loading";
import { useEffect, Suspense } from "react";
import { useTranslation } from "react-i18next";
import { SUPPORTED_LANGS } from "../constants/languages";

const NON_DEFAULT_LANGS = SUPPORTED_LANGS.filter(
  (lang) => lang !== "fr",
) as string[];

const Layout: React.FC = () => {
  const { lng } = useParams();
  const location = useLocation();
  const { i18n } = useTranslation();

  // Synchronisation bidirectionnelle : URL <-> i18n
  // Force la langue de l'interface à correspondre au segment de l'URL actuel.
  useEffect(() => {
    // Extraction du segment de langue (ex: /en/...) pour détermination du contexte locale
    const currentPath = location.pathname;
    const pathLang = currentPath.split("/")[1] ?? "";
    
    // Validation : la langue extraite est-elle supportée et non-par défaut (fr) ?
    const isSupportedLang = NON_DEFAULT_LANGS.includes(pathLang);

    if (isSupportedLang) {
      if (i18n.language !== pathLang) {
        void i18n.changeLanguage(pathLang);
      }
    } else if (i18n.language !== "fr") {
      // Fallback : si aucun préfixe valide n'est détecté, on rétablit la langue par défaut (FR).
      void i18n.changeLanguage("fr");
    }
  }, [location.pathname, i18n]);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = i18n.language;
    }
  }, [i18n.language]);

  if (lng === "fr") {
    const pathSansFr = location.pathname.replace(/^\/fr/, "") || "/";
    return (
      <Navigate to={pathSansFr + location.search + location.hash} replace />
    );
  }

  return (
    <>
      <NavBar />
      <ScrollRestoration />
      <main
        id="main-content"
        className="bg-slate-100 dark:bg-zinc-900 text-gray-700 dark:text-neutral-400 min-h-screen pt-24"
      >
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  );
};

export default Layout;
