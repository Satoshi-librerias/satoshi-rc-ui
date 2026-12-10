import "@testing-library/jest-dom/vitest";
import {
  act,
  fireEvent,
  render,
  renderHook,
  screen,
} from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import {
  AccordionItem,
  AvatarGroup,
  Breadcrumb,
  ButtonGroup,
  CalloutAction,
  LanguageSelectorList,
  LanguageSelectorSearch,
  LanguageSelector,
  ListItem,
  Pagination,
  SocialLinks,
  Stat,
  Stepper,
  Tabs,
  ThemeSelectorList,
  ThemeSelectorPanel,
  ThemeSelectorTrigger,
  Toolbar,
} from "@components/molecules";
import {
  Avatar,
  Checkbox,
  Divider,
  Input,
  Radio,
  Skeleton,
  Switch,
  Textarea,
} from "@components/atoms";
import { ThemeProvider, TranslateProvider } from "@libs";
import type { AppTheme } from "@libs";
import { useLanguageSelectorEvents } from "@/components/molecules/language-selector/hooks/use-language-selector-events.hook";
import { useResponsiveMenu } from "@/components/molecules/responsive-menu/hooks/use-responsive-menu.hook";
import { useThemeSelectorInteraction } from "@/components/molecules/theme-selector/hook/use-theme-selector-interaction.hook";

function ThemeSelectorProbe(): ReactNode {
  const interaction = useThemeSelectorInteraction({ onSelectTheme: vi.fn() });

  return (
    <div ref={interaction.containerRef}>
      <button type="button" onClick={interaction.handleToggle}>
        Toggle
      </button>
      <span>Inside</span>
    </div>
  );
}

const TRANSLATIONS = {
  es: {
    molecules: {
      pagination: "Paginación",
      previousPage: "Anterior",
      nextPage: "Siguiente",
    },
    language: {
      select: "Seleccionar idioma",
      listLabel: "Idiomas",
      searchPlaceholder: "Buscar",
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

const LIGHT_THEME: AppTheme = {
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
};

function Providers({ children }: { children: ReactNode }): ReactNode {
  return (
    <TranslateProvider
      translations={TRANSLATIONS}
      initialLanguage="es"
      fallbackLanguage="es"
      languageEncryptionKey="test"
    >
      <ThemeProvider themes={[LIGHT_THEME]} initialTheme="light">
        {children}
      </ThemeProvider>
    </TranslateProvider>
  );
}

describe("component default branches", () => {
  it("renders minimal props for every defaulted component branch", () => {
    render(
      <>
        <Avatar src="/avatar.png" />
        <Avatar />
        <Checkbox />
        <Input />
        <Radio name="choice" />
        <Skeleton />
        <Switch />
        <Textarea />
        <AccordionItem title="Title">Content</AccordionItem>
        <AvatarGroup members={[]} />
        <ButtonGroup items={[{ id: "one", label: "One" }]} />
        <CalloutAction message="Message" actionLabel="Action" />
        <Divider className="custom-divider" />
        <Stat title="Users" value="42" />
        <Stepper steps={[]} />
        <Tabs items={[]} />
        <Toolbar className="custom-toolbar" />
      </>,
    );

    expect(screen.getAllByRole("checkbox")).toHaveLength(2);
    expect(screen.getByRole("radio")).toBeInTheDocument();
    expect(screen.getByRole("switch")).toBeInTheDocument();
  });

  it("covers optional list, breadcrumb and social link branches", () => {
    render(
      <>
        <Breadcrumb
          items={[{ label: "Home" }, { label: "Page", href: "/page" }]}
        />
        <SocialLinks
          variant="overlay"
          links={[
            { name: "github", label: "GitHub", href: "https://github.com" },
          ]}
        />
        <ListItem title="Static" isDisabled={false} />
      </>,
    );

    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveClass(
      "bg-white/10",
    );
  });

  it("covers pagination previous and next callbacks", () => {
    const onPageChange = vi.fn();
    render(
      <Providers>
        <Pagination page={2} totalPages={3} onPageChange={onPageChange} />
      </Providers>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Anterior" }));
    fireEvent.click(screen.getByRole("button", { name: "Siguiente" }));
    expect(onPageChange).toHaveBeenNthCalledWith(1, 1);
    expect(onPageChange).toHaveBeenNthCalledWith(2, 3);

    const ellipsisView = render(
      <Providers>
        <Pagination page={10} totalPages={20} siblingCount={1} />
      </Providers>,
    );
    expect(
      ellipsisView.container.querySelectorAll('[aria-hidden="true"]'),
    ).not.toHaveLength(0);
  });

  it("renders empty selector states and search changes", () => {
    const onSearch = vi.fn();
    const onSelect = vi.fn();
    render(
      <>
        <LanguageSelectorList
          languages={[]}
          selectedLanguage=""
          onSelect={onSelect}
          listLabel="Languages"
          emptyMessage="Empty"
        />
        <LanguageSelectorSearch
          value=""
          onChange={onSearch}
          placeholder="Search"
        />
        <ThemeSelectorList
          themes={[]}
          selectedTheme=""
          showDescriptions
          label="Themes"
          emptyMessage="Empty"
          onSelect={onSelect}
        />
      </>,
    );

    expect(screen.getAllByText("Empty")).toHaveLength(2);
    fireEvent.change(screen.getByRole("searchbox", { name: "Search" }), {
      target: { value: "es" },
    });
    expect(onSearch).toHaveBeenCalledWith("es");
  });

  it("renders theme panel placement and trigger fallbacks", () => {
    render(
      <Providers>
        <ThemeSelectorTrigger isOpen onToggle={vi.fn()} theme={LIGHT_THEME} />
        <ThemeSelectorPanel
          themes={[LIGHT_THEME]}
          totalThemes={1}
          selectedTheme="light"
          search=""
          showSearch
          label="Themes"
          showDescriptions
          translations={{
            title: "Themes",
            searchPlaceholder: "Search",
            empty: "Empty",
            of: "of",
            results: "results",
            close: "Close",
          }}
          placement={{
            vertical: "top",
            horizontal: "left",
            maxHeight: 448,
            clampedOffset: 24,
          }}
          onSearchChange={vi.fn()}
          onSelectTheme={vi.fn()}
          onClose={vi.fn()}
        />
        <ThemeSelectorPanel
          themes={[LIGHT_THEME]}
          totalThemes={1}
          selectedTheme="light"
          search=""
          showSearch
          label="Themes"
          showDescriptions
          translations={{
            title: "Themes",
            searchPlaceholder: "Search",
            empty: "Empty",
            of: "of",
            results: "results",
            close: "Close",
          }}
          placement={{
            vertical: "bottom",
            horizontal: "right",
            maxHeight: 448,
            clampedOffset: 0,
          }}
          onSearchChange={vi.fn()}
          onSelectTheme={vi.fn()}
          onClose={vi.fn()}
        />
      </Providers>,
    );

    expect(screen.getByRole("button", { name: /Claro/ })).toBeInTheDocument();
    expect(screen.getAllByRole("searchbox", { name: "Search" })).toHaveLength(
      2,
    );
  });

  it("renders selectors with search and right-aligned panels", () => {
    const translations = Object.fromEntries(
      ["es", "en", "fr", "de", "it", "pt"].map((language) => [
        language,
        TRANSLATIONS.es,
      ]),
    );
    render(
      <TranslateProvider
        translations={translations}
        initialLanguage="es"
        fallbackLanguage="es"
        languageEncryptionKey="test"
      >
        <ThemeProvider themes={[LIGHT_THEME]} initialTheme="light">
          <LanguageSelector />
          <ThemeSelectorPanel
            themes={[LIGHT_THEME]}
            totalThemes={1}
            selectedTheme="light"
            search=""
            showSearch
            label="Themes"
            showDescriptions
            translations={{
              title: "Themes",
              searchPlaceholder: "Search",
              empty: "Empty",
              of: "of",
              results: "results",
              close: "Close",
            }}
            placement={{
              vertical: "bottom",
              horizontal: "right",
              maxHeight: 448,
              clampedOffset: 24,
            }}
            onSearchChange={vi.fn()}
            onSelectTheme={vi.fn()}
            onClose={vi.fn()}
          />
        </ThemeProvider>
      </TranslateProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Seleccionar idioma" }));
    expect(
      screen.getByRole("searchbox", { name: "Buscar" }),
    ).toBeInTheDocument();
  });
});

describe("interaction hook branches", () => {
  it("covers responsive menu close and no-container theme placement", () => {
    const menu = renderHook(() => useResponsiveMenu());
    act(() => menu.result.current.toggleMenu());
    expect(menu.result.current.isOpen).toBe(true);
    act(() => menu.result.current.closeMenu());
    expect(menu.result.current.isOpen).toBe(false);

    const theme = renderHook(() =>
      useThemeSelectorInteraction({ onSelectTheme: vi.fn() }),
    );
    act(() => theme.result.current.handleToggle());
    expect(theme.result.current.isOpen).toBe(true);
    fireEvent.resize(window);
    fireEvent.scroll(window);
    act(() => theme.result.current.handleClose());
    expect(theme.result.current.isOpen).toBe(false);
  });

  it("covers language selector event false branches", () => {
    const closeSelector = vi.fn();
    const ref = { current: null };
    renderHook(() => useLanguageSelectorEvents(ref, closeSelector));

    fireEvent.mouseDown(document.body);
    fireEvent.keyDown(document, { key: "Enter" });
    expect(closeSelector).not.toHaveBeenCalled();
  });

  it("covers theme selector inside clicks and non-Escape keys", () => {
    render(<ThemeSelectorProbe />);
    fireEvent.click(screen.getByRole("button", { name: "Toggle" }));
    fireEvent.pointerDown(screen.getByText("Inside"));
    fireEvent.keyDown(document, { key: "Enter" });
    fireEvent.click(screen.getByRole("button", { name: "Toggle" }));
    fireEvent.resize(window);
    fireEvent.scroll(window);
  });
});
