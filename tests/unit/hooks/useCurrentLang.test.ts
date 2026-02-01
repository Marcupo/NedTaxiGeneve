import { describe, it, expect, vi } from "vitest";
import { renderHook } from "@testing-library/react";
import { useCurrentLang } from "@/hooks/useCurrentLang";

// Mock react-i18next
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    i18n: {
      language: "en",
    },
  }),
}));

describe("useCurrentLang", () => {
  it("should return current language and prefix", () => {
    const { result } = renderHook(() => useCurrentLang());
    expect(result.current.lang).toBe("en");
    expect(result.current.langPrefix).toBe("/en");
  });
});
