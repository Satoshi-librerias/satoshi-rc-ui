import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ActionLink, Breadcrumb, Navigation, SocialLinks } from "@components";
import { Logo } from "@components/atoms";
import { sanitizeHref } from "@libs";

describe("URL security", () => {
  it.each([
    "javascript:alert(1)",
    "java\nscript:alert(1)",
    "data:text/html,<script>alert(1)</script>",
    "vbscript:msgbox(1)",
  ])("neutralizes unsafe href %s", (href) => {
    expect(sanitizeHref(href)).toBe("#");
  });

  it.each([
    "/internal",
    "#section",
    "https://example.com",
    "mailto:user@example.com",
    "tel:+123456789",
  ])("preserves supported href %s", (href) => {
    expect(sanitizeHref(href)).toBe(href);
  });

  it("renders unsafe URLs as inert fragments across link components", () => {
    render(
      <>
        <ActionLink href="javascript:alert(1)">Action</ActionLink>
        <Logo alt="Brand" href="data:text/html,test" src="/logo.svg" />
        <Breadcrumb
          items={[{ label: "Unsafe", href: "javascript:alert(1)" }]}
        />
        <Navigation
          items={[{ label: "Unsafe", href: "javascript:alert(1)" }]}
        />
        <SocialLinks
          links={[
            {
              href: "javascript:alert(1)",
              label: "Unsafe",
              name: "github",
            },
          ]}
        />
      </>,
    );

    expect(screen.getByRole("link", { name: "Action" })).toHaveAttribute(
      "href",
      "#",
    );
    expect(screen.getByRole("link", { name: "Brand" })).toHaveAttribute(
      "href",
      "#",
    );
    const unsafeLinks = screen
      .getAllByRole("link")
      .filter((link) => link.getAttribute("href") === "#");
    expect(unsafeLinks).toHaveLength(4);
    for (const link of unsafeLinks) {
      expect(link).toHaveAttribute("href", "#");
    }
  });

  it("escapes markup supplied as visible content", () => {
    render(
      <ActionLink href="/safe">{"<img src=x onerror=alert(1)>"}</ActionLink>,
    );

    expect(document.querySelector("img")).not.toBeInTheDocument();
    expect(screen.getByRole("link")).toHaveTextContent(
      "<img src=x onerror=alert(1)>",
    );
  });
});
