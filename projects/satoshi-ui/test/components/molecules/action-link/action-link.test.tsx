import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ActionLink } from "@components/molecules";

describe("ActionLink", () => {
  it("renders a themed link with a decorative arrow", () => {
    render(<ActionLink href="#contact">Hablemos</ActionLink>);

    const link = screen.getByRole("link", { name: "Hablemos" });

    expect(link).toHaveAttribute("href", "#contact");
    expect(link.querySelector('[aria-hidden="true"]')).toHaveTextContent("→");
  });

  it("supports the compact inline variant", () => {
    render(
      <ActionLink href="#details" variant="inline">
        Ver detalles
      </ActionLink>,
    );

    expect(screen.getByRole("link", { name: "Ver detalles" })).toHaveClass(
      "gap-1.5",
    );
  });
});
