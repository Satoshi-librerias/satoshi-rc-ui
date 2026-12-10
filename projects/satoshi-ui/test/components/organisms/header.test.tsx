import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import {
  Header,
  HeaderActions,
  HeaderBrand,
  HeaderComposition,
  HeaderSpacer,
} from "@components/organisms";
import { ThemeProvider, TranslateProvider } from "@libs";
import type { AppTheme } from "@libs";

const TRANSLATIONS = {
  es: {
    menu: { open: "Abrir", close: "Cerrar" },
    navigation: { ariaLabel: "Navegación" },
    language: {
      select: "Seleccionar idioma",
      listLabel: "Idiomas",
      searchPlaceholder: "Buscar idioma",
      empty: "Sin idiomas",
      selected: "Seleccionado",
    },
    theme: {
      title: "Temas",
      searchPlaceholder: "Buscar tema",
      select: "Seleccionar tema",
      selected: "Seleccionado",
      empty: "Sin temas",
      of: "de",
      results: "resultados",
      close: "Cerrar",
    },
    themes: {
      light: { name: "Claro", description: "Tema claro" },
      dark: { name: "Oscuro", description: "Tema oscuro" },
    },
  },
};

const THEMES: readonly AppTheme[] = [
  {
    name: "light",
    manifest: {
      id: "light",
      name: "themes.light.name",
      description: "themes.light.description",
      version: "1.0.0",
      author: "Satoshi",
      tags: [],
      supportedFeatures: [],
      isDefault: true,
      isExperimental: false,
    },
  },
];

function Providers({ children }: { children: ReactNode }): ReactNode {
  return (
    <TranslateProvider
      translations={TRANSLATIONS}
      initialLanguage="es"
      fallbackLanguage="es"
      languageEncryptionKey="test"
    >
      <ThemeProvider themes={THEMES} initialTheme="light">
        {children}
      </ThemeProvider>
    </TranslateProvider>
  );
}

describe("Header", () => {
  it("renders the default header and mobile navigation", () => {
    render(
      <Providers>
        <Header
          logo={{
            src: "/logo.svg",
            mobileSrc: "/mobile.svg",
            alt: "Brand",
            href: "/",
          }}
          navigationItems={[
            { label: "Home", href: "/" },
            { label: "Docs", href: "https://example.com" },
          ]}
          activeHref="/"
        />
      </Providers>,
    );

    expect(screen.getByRole("link", { name: "Brand" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Abrir" }));
    expect(screen.getAllByRole("link", { name: "Home" })).toHaveLength(2);
    expect(screen.getByRole("button", { name: "Cerrar" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );

    fireEvent.click(screen.getAllByRole("link", { name: "Home" }).at(-1)!);
    expect(screen.getByRole("button", { name: "Abrir" })).toBeInTheDocument();
  });

  it("supports right-positioned compact selectors and hidden sections", () => {
    const { container } = render(
      <Providers>
        <Header
          additionalActions={<button type="button">Action</button>}
          logoPosition="right"
          mobileSelectors="compact"
          position="fixed"
          showLanguageSelector={true}
          showLogo={false}
          showNavigation={false}
          showThemeSelector={true}
          surface="transparent"
        />
      </Providers>,
    );

    expect(container.querySelector("header")).toHaveClass(
      "fixed",
      "bg-base-100/70",
    );
    expect(
      screen.queryByRole("link", { name: "Brand" }),
    ).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Abrir" }));
    expect(screen.getAllByRole("button", { name: "Action" })).toHaveLength(2);
    fireEvent.click(
      screen.getAllByRole("button", { name: /Seleccionar tema/ }).at(-1)!,
    );
    expect(
      screen.getAllByRole("button", { name: "Cerrar" }).length,
    ).toBeGreaterThan(0);
  });

  it("renders panel selectors and preserves selector clicks", () => {
    render(
      <Providers>
        <Header
          mobileSelectors="panel"
          showLanguageSelector={true}
          showThemeSelector={true}
        />
      </Providers>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Abrir" }));
    fireEvent.click(
      screen.getAllByRole("button", { name: /Seleccionar tema/ }).at(-1)!,
    );
    expect(
      screen.getAllByRole("button", { name: "Cerrar" }).length,
    ).toBeGreaterThan(0);
  });

  it("renders composition and spacer variants", () => {
    const { rerender } = render(
      <Providers>
        <HeaderComposition
          position="sticky"
          surface="transparent"
          className="custom"
        >
          <HeaderBrand className="brand">
            <span>Brand</span>
          </HeaderBrand>
          <HeaderActions className="actions">
            <span>Actions</span>
          </HeaderActions>
        </HeaderComposition>
        <HeaderSpacer position="fixed" compact />
        <HeaderSpacer position="fixed" />
      </Providers>,
    );

    expect(screen.getByText("Brand").parentElement).toHaveClass("brand");
    expect(screen.getByText("Actions").parentElement).toHaveClass("actions");
    expect(
      document.querySelector('div[aria-hidden="true"]'),
    ).toBeInTheDocument();

    rerender(
      <Providers>
        <HeaderSpacer position="static" />
      </Providers>,
    );
    expect(
      document.querySelector('[aria-hidden="true"]'),
    ).not.toBeInTheDocument();
  });
});
