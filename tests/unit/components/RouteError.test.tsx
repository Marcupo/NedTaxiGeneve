import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import RouteError from "@/components/RouteError";
import { MemoryRouter } from "react-router-dom";

describe("RouteError", () => {
  it("should render error message", () => {
    render(
      <MemoryRouter>
        <RouteError />
      </MemoryRouter>,
    );
    expect(
      screen.getByText(/Oups ! Une erreur est survenue/),
    ).toBeInTheDocument();
    expect(screen.getByText(/Retour à l'accueil/)).toBeInTheDocument();
  });
});
