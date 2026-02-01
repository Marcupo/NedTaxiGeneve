import { writeFile } from "node:fs/promises";
import destinations from "../src/data/destinations.json" with { type: "json" };

const baseUrl = "https://ned-taxi-geneve.ch";
const locales = ["fr", "en", "de"];
const urls = ["/", "/destinations", "/contact", "/prix", "/informations"];

try {
  const sitemapEntries = [];

  // Génère les URLs multilingues pour les pages statiques
  urls.forEach((path) => {
    locales.forEach((lng) => {
      const url =
        lng === "fr" ? `${baseUrl}${path}` : `${baseUrl}/${lng}${path}`;
      sitemapEntries.push(`<url><loc>${url}</loc></url>`);
    });
  });

  // Génère pour chaque destination, chaque langue
  destinations.forEach((dest) => {
    locales.forEach((lng) => {
      const url =
        lng === "fr"
          ? `${baseUrl}/destinations/${dest.slug}`
          : `${baseUrl}/${lng}/destinations/${dest.slug}`;
      sitemapEntries.push(`<url><loc>${url}</loc></url>`);
    });
  });

  // Mets à jour ici pour ajouter d’autres pages dynamiques si besoin
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries.join("\n")}\n</urlset>\n`;

  await writeFile("./public/sitemap.xml", xml, "utf8");
  console.log("Sitemap généré : ./public/sitemap.xml");
} catch (error) {
  console.error("Erreur lors de la génération du sitemap:", error);
}
