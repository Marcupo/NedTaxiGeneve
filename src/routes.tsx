import { lazy, Suspense } from "react";
import { Navigate } from "react-router-dom";
import type { RouteRecord } from "vite-react-ssg";
import type { ReactElement } from "react";
import { I18nextProvider } from "react-i18next";
import { ThemeProvider } from "./context/ThemeContext";
import { SUPPORTED_LANGS } from "./constants/languages";
import { getDestinationSlugs } from "./content/destinations";
import i18n from "./i18n";
import Loading from "./components/Loading";
import RouteError from "./components/RouteError";
import NotFound from "./routes/NotFound";

const Layout = lazy(() => import("./components/Layout"));
const Home = lazy(() => import("./routes/Home"));
const Informations = lazy(() => import("./routes/Informations"));
const Destinations = lazy(() => import("./routes/Destinations"));
const DestinationPage = lazy(() => import("./routes/DestinationPage"));
const Prix = lazy(() => import("./routes/Prix"));
const Contact = lazy(() => import("./routes/Contact"));

const slugs = getDestinationSlugs();

const withProviders = (el: ReactElement): ReactElement => (
  <I18nextProvider i18n={i18n}>
    <ThemeProvider>
      <Suspense fallback={<Loading />}>{el}</Suspense>
    </ThemeProvider>
  </I18nextProvider>
);

const routes: RouteRecord[] = [
  {
    path: "/",
    element: withProviders(<Layout />),
    errorElement: <RouteError />,
    children: [
      { index: true, element: <Home />, errorElement: <RouteError /> },
      {
        path: "informations",
        element: <Informations />,
        errorElement: <RouteError />,
      },
      {
        path: "destinations",
        element: <Destinations />,
        errorElement: <RouteError />,
      },
      {
        path: "destinations/:slug",
        element: <DestinationPage />,
        getStaticPaths: () => slugs.map((s) => `destinations/${s}`),
        errorElement: <RouteError />,
      },
      { path: "prix", element: <Prix />, errorElement: <RouteError /> },
      { path: "contact", element: <Contact />, errorElement: <RouteError /> },
      { path: "404", element: <NotFound />, errorElement: <RouteError /> },
      { path: "*", element: <Navigate to="/404" replace /> },
    ],
  },
  ...SUPPORTED_LANGS.map((lng) => ({
    path: `/${lng}`,
    element: withProviders(<Layout />),
    errorElement: <RouteError />,
    children: [
      { index: true, element: <Home />, errorElement: <RouteError /> },
      {
        path: "informations",
        element: <Informations />,
        errorElement: <RouteError />,
      },
      {
        path: "destinations",
        element: <Destinations />,
        errorElement: <RouteError />,
      },
      {
        path: "destinations/:slug",
        element: <DestinationPage />,
        getStaticPaths: () =>
          ["en", "de"].includes(lng)
            ? slugs.map((s) => `destinations/${s}`)
            : [], // Only generate for this lang? Logic was complex before.
        errorElement: <RouteError />,
      },
      { path: "prix", element: <Prix />, errorElement: <RouteError /> },
      { path: "contact", element: <Contact />, errorElement: <RouteError /> },
      { path: "404", element: <NotFound />, errorElement: <RouteError /> },
      { path: "*", element: <Navigate to={`/${lng}/404`} replace /> },
    ],
  })),
];

export default routes;
