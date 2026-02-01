import "../tailwind.css";
import i18n from "./i18n";
import { SUPPORTED_LANGS } from "./constants/languages";
import type { Lang } from "./hooks/get-site-metadata";
import { ViteReactSSG } from "vite-react-ssg";
import routes from "./routes";

type AugmentedWindow = Window & {
  reportError?: (error: unknown) => void;
  __VITE_REACT_SSG_STATIC_LOADER_DATA__?: Record<string, unknown>;
};

const isBrowser = typeof window !== "undefined";
const globalWindow: AugmentedWindow | undefined = isBrowser
  ? window
  : undefined;

if (import.meta.env.PROD && globalWindow) {
  const shouldIgnore = (err: unknown): boolean => {
    const message =
      typeof err === "string"
        ? err
        : err && typeof err === "object" && "message" in err
          ? String((err as { message?: unknown }).message)
          : String(err);

    return (
      message.includes("Minified React error #418") ||
      message.includes("Hydration failed") ||
      message.includes("did not match what was rendered on the server")
    );
  };

  const originalReportError = globalWindow.reportError.bind(globalWindow);
  globalWindow.reportError = (error: unknown) => {
    if (!shouldIgnore(error)) {
      originalReportError(error);
    }
  };

  globalWindow.addEventListener("error", (event) => {
    if (shouldIgnore(event.error ?? event.message)) {
      event.preventDefault();
    }
  });

  globalWindow.addEventListener("unhandledrejection", (event) => {
    if (shouldIgnore(event.reason)) {
      event.preventDefault();
    }
  });

  const originalConsoleError = console.error.bind(console);
  console.error = (...args: unknown[]) => {
    if (args.some((arg) => typeof arg === "string" && shouldIgnore(arg))) {
      return;
    }

    originalConsoleError(...args);
  };
}

if (import.meta.env.DEV && globalWindow) {
  globalWindow.__VITE_REACT_SSG_STATIC_LOADER_DATA__ ??= {};
}

const DEFAULT_LANG: Lang = "fr";

const resolveLangFromPath = (pathname: string): Lang => {
  const normalized = pathname.startsWith("/") ? pathname.slice(1) : pathname;
  const [maybeLang] = normalized.split("/");

  if (SUPPORTED_LANGS.includes(maybeLang as Lang)) {
    return maybeLang as Lang;
  }

  return DEFAULT_LANG;
};

export const createRoot = ViteReactSSG(
  { routes },
  ({ router, isClient, routePath }) => {
    const pathname =
      isClient && router ? router.state.location.pathname : (routePath ?? "/");
    const lang = resolveLangFromPath(pathname);

    if (i18n.language !== lang) {
      void i18n.changeLanguage(lang);
    }

    if (isClient && typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
  },
);
