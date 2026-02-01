import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Layout from "@/components/Layout";
import { MemoryRouter, Routes, Route } from "react-router-dom";

// Mock ScrollRestoration from react-router-dom
vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react-router-dom")>();
  return {
    ...actual,
    ScrollRestoration: () => null,
  };
});

// Mock react-i18next
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: {
      language: "fr",
      changeLanguage: vi.fn(),
    },
  }),
}));

// Mock child components
vi.mock("@/components/ui/NavBar", () => ({
  default: () => <div>NavBar</div>,
}));
vi.mock("@/components/ui/Footer", () => ({
  default: () => <div>Footer</div>,
}));
vi.mock("@/components/Loading", () => ({
  default: () => <div>Loading</div>,
}));

describe("Layout", () => {
  it("should render layout structure", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<div>Content</div>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText("NavBar")).toBeInTheDocument();
    expect(screen.getByText("Footer")).toBeInTheDocument();
    expect(screen.getByText("Content")).toBeInTheDocument();
  });
});
