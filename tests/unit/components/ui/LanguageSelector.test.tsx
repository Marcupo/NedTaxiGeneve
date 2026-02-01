import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import LanguageSelector from "@/components/ui/LanguageSelector";

// Mock react-i18next
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

describe("LanguageSelector", () => {
  const mockOnToggle = vi.fn();
  const mockOnChange = vi.fn();

  it("should render current language", () => {
    render(
      <LanguageSelector
        lang="fr"
        isOpen={false}
        onToggle={mockOnToggle}
        onChange={mockOnChange}
      />,
    );
    expect(screen.getByText("FR")).toBeInTheDocument();
  });

  it("should toggle menu on click", () => {
    render(
      <LanguageSelector
        lang="fr"
        isOpen={false}
        onToggle={mockOnToggle}
        onChange={mockOnChange}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: /FR/i }));
    expect(mockOnToggle).toHaveBeenCalled();
  });

  it("should show options when open", () => {
    render(
      <LanguageSelector
        lang="fr"
        isOpen={true}
        onToggle={mockOnToggle}
        onChange={mockOnChange}
      />,
    );
    expect(screen.getByRole("listbox")).toBeVisible();
    expect(screen.getByText("EN")).toBeInTheDocument();
    expect(screen.getByText("DE")).toBeInTheDocument();
  });

  it("should call onChange when option selected", () => {
    render(
      <LanguageSelector
        lang="fr"
        isOpen={true}
        onToggle={mockOnToggle}
        onChange={mockOnChange}
      />,
    );
    fireEvent.click(screen.getByText("EN"));
    expect(mockOnChange).toHaveBeenCalledWith("en");
  });
});
