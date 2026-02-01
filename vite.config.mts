import type { PluginOption } from "vite";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";
import path from "node:path";
import { fileURLToPath } from "node:url";

const debug = process.env["BUILD_DEBUG"] === "true";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig(() => {
  const plugins: PluginOption[] = [
    ...tailwindcss(),
    react({
      babel: {
        plugins: ["babel-plugin-react-compiler"],
      },
    }),
    VitePWA({
      registerType: "autoUpdate",
      manifest: {
        name: "Ned Taxi Genève",
        short_name: "Ned Taxi",
        description: "Service de transport privé à Genève et en Suisse.",
        display: "standalone",
        background_color: "#18181b",
        theme_color: "#fcb91a",
        start_url: "/",
        lang: "fr",
        icons: [
          {
            src: "/web-app-manifest-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/web-app-manifest-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
          {
            src: "/favicon.svg",
            sizes: "any",
            type: "image/svg+xml",
            purpose: "any maskable",
          },
        ],
      },
      workbox: {
        clientsClaim: true,
        skipWaiting: true,
        globPatterns: ["**/*.{js,css,html,ico,png,svg,webp,jpg,jpeg,json}"],
        runtimeCaching: [
          {
            urlPattern: /\.(?:png|jpg|jpeg|svg|webp|ico)$/,
            handler: "CacheFirst",
            options: {
              cacheName: "images",
              expiration: { maxEntries: 50, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
          {
            urlPattern: /\.(?:css|woff2?|ttf|otf)$/,
            handler: "StaleWhileRevalidate",
            options: {
              cacheName: "static-resources",
              expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
        ],
      },
      includeAssets: [
        "favicon.ico",
        "favicon.svg",
        "favicon-96x96.png",
        "apple-touch-icon.png",
      ],
    }),
  ];

  return {
    plugins,
    resolve: {
      alias: {
        "@/": `${path.resolve(__dirname, "src")}/`,
        "@": path.resolve(__dirname, "src"),
        "react-router-dom/server.js": "react-router-dom/server",
      },
    },
    server: {
      open: true,
      host: true,
      port: 5173,
      strictPort: true,
    },
    preview: {
      port: 4173,
      strictPort: true,
    },
    build: {
      outDir: "dist",
      assetsDir: "assets",
      sourcemap: debug,
      minify: debug ? false : ("terser" as const),
      target: "es2020",
      cssTarget: "chrome61",
      modulePreload: {
        polyfill: true,
      },
      reportCompressedSize: !debug,
      chunkSizeWarningLimit: 600,
      ...(debug
        ? {}
        : {
            terserOptions: {
              compress: {
                drop_console: true,
                drop_debugger: true,
                pure_funcs: ["console.info", "console.debug"],
                passes: 3,
              },
              format: {
                comments: false,
              },
            },
          }),
    },
  };
});
