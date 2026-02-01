import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import PriceSimulator from "@/components/pricing/PriceSimulator";

// Mock react-i18next
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string, options?: any) => {
      if (key === "sim_range") return `Range: ${options.min} - ${options.max}`;
      return key;
    },
  }),
}));

describe("PriceSimulator", () => {
  it("should render initial state", () => {
    render(<PriceSimulator />);
    expect(screen.getByText("8 km")).toBeInTheDocument();
    // Initial calculation check (approximate)
    expect(screen.getByText(/Range:/)).toBeInTheDocument();
  });

  it("should toggle tariff II triggers", () => {
    render(<PriceSimulator />);
    const nightCheckbox = screen.getByLabelText("sim_check_night_we_holiday");
    fireEvent.click(nightCheckbox);
    expect(nightCheckbox).toBeChecked();
    expect(screen.getByText("sim_t2_badge")).toBeInTheDocument();
  });

  it("should update bag counts", () => {
    render(<PriceSimulator />);
    const bagsInput = screen.getByLabelText("sim_bags_5_30");
    fireEvent.change(bagsInput, { target: { value: "2" } });
    expect(bagsInput).toHaveValue(2);
  });

  it("should render address inputs and calculate button", () => {
    render(<PriceSimulator />);
    expect(screen.getByLabelText("sim_pickup_label")).toBeInTheDocument();
    expect(screen.getByLabelText("sim_dropoff_label")).toBeInTheDocument();
    expect(screen.getByText("sim_calculate_btn_price")).toBeInTheDocument();
  });
});
