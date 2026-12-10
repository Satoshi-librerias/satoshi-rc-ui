import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SocialLinks } from "@components/molecules";

describe("SocialLinks", () => {
  it("renders accessible external profile links", () => {
    render(
      <SocialLinks
        links={[
          {
            href: "https://github.com/example",
            label: "GitHub",
            name: "github",
          },
        ]}
      />,
    );

    const link = screen.getByRole("link", { name: "GitHub" });

    expect(link).toHaveAttribute("href", "https://github.com/example");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noreferrer");
  });
});
