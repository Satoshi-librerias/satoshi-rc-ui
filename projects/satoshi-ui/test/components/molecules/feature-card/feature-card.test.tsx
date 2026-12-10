import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { FeatureCard } from "@components/molecules";

describe("FeatureCard", () => {
  it("renders the feature content and composition slot", () => {
    render(
      <FeatureCard
        description="Soluciones para el negocio"
        icon={<span aria-hidden="true">Icon</span>}
        number="01"
        title="Desarrollo"
      >
        <a href="#details">Ver detalles</a>
      </FeatureCard>,
    );

    expect(
      screen.getByRole("heading", { name: "Desarrollo" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Soluciones para el negocio")).toBeInTheDocument();
    expect(screen.getByText("01")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ver detalles" })).toHaveAttribute(
      "href",
      "#details",
    );
  });

  it("applies the compact layout for concise cards", () => {
    render(
      <FeatureCard
        icon={<span aria-hidden="true">Icon</span>}
        number="02"
        title="Colaboracion"
        variant="compact"
      />,
    );

    expect(screen.getByRole("article")).toHaveClass("p-4");
    expect(screen.getByText("02")).toBeInTheDocument();
  });
});
