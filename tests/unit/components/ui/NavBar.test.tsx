import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import NavBar from "@/components/ui/NavBar";
import { MemoryRouter } from "react-router-dom";

// Mock react-i18next
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

// Mock hooks
import { ThemeProvider } from "@/context/ThemeContext";

// Mock hooks
vi.mock("@/hooks/useCurrentLang", () => ({
  useCurrentLang: () => ({
    lang: "fr",
    langPrefix: "",
  }),
}));

describe("NavBar", () => {
  it("should render logo and links", () => {
    render(
      <MemoryRouter>
        <ThemeProvider>
          <NavBar />
        </ThemeProvider>
      </MemoryRouter>,
    );
    expect(screen.getByAltText("altLogo")).toBeInTheDocument();
    expect(screen.getByText("home")).toBeInTheDocument();
    expect(screen.getByText("contact")).toBeInTheDocument();
  });

  it("should toggle mobile menu", () => {
    render(
      <MemoryRouter>
        <ThemeProvider>
          <NavBar />
        </ThemeProvider>
      </MemoryRouter>,
    );
    const button = screen.getByLabelText("openMenu");
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
  });
});
