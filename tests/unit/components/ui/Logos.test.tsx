import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Logos from "@/components/ui/Logos";

// Mock react-i18next
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

describe("Logos", () => {
  it("should render all social links", () => {
    render(<Logos />);
    const waLogos = screen.getAllByLabelText("logoWA");
    expect(waLogos.length).toBeGreaterThan(0);
    const tgLogos = screen.getAllByLabelText("logoTelegram");
    expect(tgLogos.length).toBeGreaterThan(0);
    const instaLogos = screen.getAllByLabelText("logoInsta");
    expect(instaLogos.length).toBeGreaterThan(0);
    const fbLogos = screen.getAllByLabelText("logoFac");
    expect(fbLogos.length).toBeGreaterThan(0);
    const liLogos = screen.getAllByLabelText("logoLidin");
    expect(liLogos.length).toBeGreaterThan(0);
  });

  it("should have correct links", () => {
    render(<Logos />);
    expect(screen.getByTitle("WhatsApp").closest("a")).toHaveAttribute(
      "href",
      "https://wa.me/message/SHNFDVEPSBABO1",
    );
    expect(screen.getByTitle("Instagram").closest("a")).toHaveAttribute(
      "href",
      "https://www.instagram.com/ned_taxi/",
    );
  });
});
