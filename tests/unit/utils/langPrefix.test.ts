import { describe, it, expect } from "vitest";
import { getLangPrefix } from "@/utils/langPrefix";

describe("getLangPrefix", () => {
  it("should return empty string for 'fr'", () => {
    expect(getLangPrefix("fr")).toBe("");
  });

  it("should return '/en' for 'en'", () => {
    expect(getLangPrefix("en")).toBe("/en");
  });

  it("should return '/de' for 'de'", () => {
    expect(getLangPrefix("de")).toBe("/de");
  });
});
