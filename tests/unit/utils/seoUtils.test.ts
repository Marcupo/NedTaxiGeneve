import { describe, it, expect } from "vitest";
import {
  getHreflangs,
  getMetaTags,
  getJsonLdTaxi,
  getJsonLdOrganization,
  getJsonLdBreadcrumb,
  getJsonLdFAQ,
} from "@/utils/seoUtils";

describe("seoUtils", () => {
  describe("getHreflangs", () => {
    it("should return correct hreflangs for root path", () => {
      const hreflangs = getHreflangs("https://example.com", "/");
      expect(hreflangs).toContainEqual({
        lang: "fr",
        url: "https://example.com/",
      });
      expect(hreflangs).toContainEqual({
        lang: "en",
        url: "https://example.com/en/",
      });
      expect(hreflangs).toContainEqual({
        lang: "x-default",
        url: "https://example.com/",
      });
    });

    it("should return correct hreflangs for nested path", () => {
      const hreflangs = getHreflangs("https://example.com", "/contact");
      expect(hreflangs).toContainEqual({
        lang: "fr",
        url: "https://example.com/contact",
      });
      expect(hreflangs).toContainEqual({
        lang: "en",
        url: "https://example.com/en/contact",
      });
    });
  });

  describe("getMetaTags", () => {
    it("should return basic meta tags", () => {
      const tags = getMetaTags({
        title: "Test Title",
        description: "Test Description",
        image: "/test.jpg",
        url: "https://example.com",
      });
      expect(tags).toContainEqual({
        property: "og:title",
        content: "Test Title",
      });
      expect(tags).toContainEqual({
        property: "og:description",
        content: "Test Description",
      });
    });
  });

  describe("getJsonLdTaxi", () => {
    it("should return null if meta is missing", () => {
      expect(getJsonLdTaxi(null)).toBeNull();
    });

    it("should return valid JSON-LD object", () => {
      const meta = {
        title: "Taxi Service",
        description: "Best taxi",
        image: "/logo.png",
        siteUrl: "https://taxi.com",
      };
      const jsonLd = getJsonLdTaxi(meta);
      expect(jsonLd?.["@type"]).toBe("TaxiService");
      expect(jsonLd?.["name"]).toBe("Taxi Service");
    });
  });

  describe("getJsonLdOrganization", () => {
    it("should return valid JSON-LD object", () => {
      const meta = {
        title: "Taxi Org",
        description: "Org desc",
        image: "/logo.png",
        siteUrl: "https://taxi.com",
      };
      const jsonLd = getJsonLdOrganization(meta);
      expect(jsonLd?.["@type"]).toBe("Organization");
      expect(jsonLd?.["name"]).toBe("Taxi Org");
    });
  });

  describe("getJsonLdBreadcrumb", () => {
    it("should return correct breadcrumb for home", () => {
      const breadcrumb = getJsonLdBreadcrumb("/", "fr", "https://taxi.com");
      const itemList = breadcrumb?.["itemListElement"] as
        | Record<string, unknown>[]
        | undefined;
      expect(itemList).toHaveLength(1);
      expect(itemList?.[0]?.["name"]).toBe("Accueil");
    });

    it("should return correct breadcrumb for destinations", () => {
      const breadcrumb = getJsonLdBreadcrumb(
        "/destinations/paris",
        "fr",
        "https://taxi.com",
      );
      const itemList = breadcrumb?.["itemListElement"] as
        | Record<string, unknown>[]
        | undefined;
      expect(itemList).toHaveLength(3);
      expect(itemList?.[1]?.["name"]).toBe("Destinations");
      expect(itemList?.[2]?.["name"]).toBe("paris");
    });
  });

  describe("getJsonLdFAQ", () => {
    it("should return null for unsupported lang", () => {
      expect(getJsonLdFAQ("xx")).toBeNull();
    });

    it("should return FAQ for supported lang", () => {
      const faq = getJsonLdFAQ("fr");
      expect(faq?.["@type"]).toBe("FAQPage");
      expect(faq?.["mainEntity"]).toBeDefined();
    });
  });
});
