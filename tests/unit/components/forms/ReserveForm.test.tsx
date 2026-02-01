import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import ReserveForm from "@/components/forms/ReserveForm";

// Mock react-i18next
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: {
      language: "fr",
    },
  }),
}));

describe("ReserveForm", () => {
  beforeEach(() => {
    global.fetch = vi.fn();
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-01-01T10:00:00"));
    // Mock scrollIntoView
    window.HTMLElement.prototype.scrollIntoView = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it("should render form fields", () => {
    render(<ReserveForm />);
    expect(screen.getByLabelText("firstName")).toBeInTheDocument();
    expect(screen.getByLabelText("lastName")).toBeInTheDocument();
    expect(screen.getByLabelText("emailAdrss")).toBeInTheDocument();
    expect(screen.getByLabelText("phoneNumber")).toBeInTheDocument();
    expect(screen.getByLabelText("pickUpTime")).toBeInTheDocument();
  });
});
