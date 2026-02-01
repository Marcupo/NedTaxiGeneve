import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import PriceFAQ from "@/components/pricing/PriceFAQ";

// Mock react-i18next
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

// Mock hooks
vi.mock("@/hooks/useCurrentLang", () => ({
  useCurrentLang: () => ({
    lang: "fr",
  }),
}));

// Mock data
vi.mock("@/data/faqPrice", () => ({
  faqDataPrice: {
    fr: [
      {
        question: "Price Question 1",
        answer: "Price Answer 1",
      },
    ],
  },
}));

describe("PriceFAQ", () => {
  it("should render faq items", () => {
    render(<PriceFAQ />);
    expect(screen.getByText("priceFaqTitle")).toBeInTheDocument();
    expect(screen.getByText("Price Question 1")).toBeInTheDocument();
    expect(screen.getByText("Price Answer 1")).toBeInTheDocument();
  });
});
