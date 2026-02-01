import { describe, it, expect } from "vitest";
import { getSiteMetadata } from "@/hooks/get-site-metadata";

describe("getSiteMetadata", () => {
  it("should return metadata for default lang (fr)", () => {
    const meta = getSiteMetadata();
    expect(meta.title).toBeDefined();
    // Check if title is a string (resolved) not an object
    expect(typeof meta.title).toBe("string");
  });

  it("should return metadata for specific lang (en)", () => {
    const meta = getSiteMetadata("en");
    expect(meta.title).toBeDefined();
    expect(typeof meta.title).toBe("string");
  });
});
