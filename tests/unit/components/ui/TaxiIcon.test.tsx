import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import TaxiIcon from "@/components/ui/TaxiIcon";

// Mock react-i18next
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

describe("TaxiIcon", () => {
  it("should render correctly", () => {
    render(<TaxiIcon />);
    const svg = screen.getByRole("img");
    expect(svg).toBeInTheDocument();
    expect(screen.getByText("taxiCar")).toBeInTheDocument();
  });

  it("should apply custom className", () => {
    render(<TaxiIcon className="custom-class" />);
    const svg = screen.getByRole("img");
    expect(svg).toHaveClass("custom-class");
  });
});
