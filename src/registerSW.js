import { registerSW } from "virtual:pwa-register";

async function initServiceWorker() {
  const canRegister =
    import.meta.env.PROD &&
    typeof navigator !== "undefined" &&
    "serviceWorker" in navigator;

  if (!canRegister) {
    return;
  }

  const manifestUrl = "/manifest.webmanifest";

  try {
    const res = await fetch(manifestUrl);
    const contentType = res.headers.get("content-type") ?? "";

    if (
      !res.ok ||
      !(contentType.includes("json") || contentType === "application/manifest+json")
    ) {
      throw new Error(`Invalid JSON response from ${manifestUrl}`);
    }

    await res.json();

    registerSW({
      immediate: true,
      onRegistered() {},
      onRegisterError(error) {
        console.error("SW registration error:", error);
      },
    });
  } catch (error) {
    console.error("Failed to register service worker:", error);
  }
}

initServiceWorker();
