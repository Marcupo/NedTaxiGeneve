import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Footer from "@/components/ui/Footer";
import { MemoryRouter } from "react-router-dom";

// Mock react-i18next
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: {
      changeLanguage: vi.fn(),
    },
  }),
}));

// Mock hooks
vi.mock("@/hooks/useCurrentLang", () => ({
  useCurrentLang: () => ({
    lang: "fr",
    langPrefix: "",
  }),
}));

describe("Footer", () => {
  it("should render correctly", () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>,
    );
    expect(screen.getAllByText("compagnyName").length).toBeGreaterThan(0);
    expect(screen.getByText("home")).toBeInTheDocument();
    expect(screen.getByText("contact")).toBeInTheDocument();
  });
});
