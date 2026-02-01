import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Faq from "@/components/ui/Faq";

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
vi.mock("@/data/faqData", () => ({
  faqData: {
    fr: [
      {
        question: "Question 1",
        answer: "Answer 1",
      },
    ],
  },
}));

describe("Faq", () => {
  it("should render faq items", () => {
    render(<Faq />);
    expect(screen.getByText("freqQuestion")).toBeInTheDocument();
    expect(screen.getByText("Question 1")).toBeInTheDocument();
    expect(screen.getByText("Answer 1")).toBeInTheDocument();
  });
});
