import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  AccordionItem,
  AvatarGroup,
  Breadcrumb,
  ButtonGroup,
  CalloutAction,
  CookieConsent,
  EmptyState,
  FormField,
  GuidedTour,
  InputGroup,
  LanguageSelector,
  ListItem,
  Navigation,
  Pagination,
  ResponsiveMenu,
  SearchBar,
  SectionHeading,
  Stat,
  Stepper,
  Tabs,
  ThemeSelector,
  Toolbar,
} from "@components/molecules";
import { ThemeProvider, TranslateProvider } from "@libs";
import type { AppTheme } from "@libs";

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
    menu: { open: "Abrir", close: "Cerrar" },
  },
  en: {
    molecules: {
      pagination: "Pagination",
      previousPage: "Previous",
      nextPage: "Next",
    },
    language: {
      select: "Select language",
      listLabel: "Languages",
      searchPlaceholder: "Search",
      empty: "No languages",
      selected: "Selected",
    },
    theme: {
      title: "Themes",
      searchPlaceholder: "Search theme",
      select: "Select theme",
      selected: "Selected",
      empty: "No themes",
      of: "of",
      results: "results",
      close: "Close",
    },
    themes: {
      light: { name: "Light", description: "Light theme" },
      dark: { name: "Dark", description: "Dark theme" },
    },
    menu: { open: "Open", close: "Close" },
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
  {
    name: "dark",
    manifest: {
      id: "dark",
      name: "themes.dark.name",
      description: "themes.dark.description",
      version: "1.0.0",
      author: "Satoshi",
      tags: [],
      supportedFeatures: [],
      isDefault: false,
      isExperimental: false,
    },
  },
];

function Providers({ children }: { children: ReactNode }): ReactNode {
  return (
    <TranslateProvider
      translations={TRANSLATIONS}
      initialLanguage="es"
      fallbackLanguage="en"
      languageEncryptionKey="test"
    >
      <ThemeProvider themes={THEMES} initialTheme="light">
        {children}
      </ThemeProvider>
    </TranslateProvider>
  );
}

const CONSENT_TRANSLATIONS = {
  title: "Cookies",
  description: "Description",
  details: "Details",
  necessary: "Necessary",
  optional: "Optional",
  necessaryOnly: "Necessary only",
  manage: "Manage",
  acceptAll: "Accept all",
  save: "Save",
  settings: "Settings",
};

const TOUR_TRANSLATIONS = {
  openGuide: "Open guide",
  stepOf: "Step {current} of {total}",
  next: "Next",
  back: "Back",
  finish: "Finish",
  skip: "Skip",
};

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  document.body.style.overflow = "";
});

describe("simple molecules", () => {
  it("renders accordion, avatar group and breadcrumb branches", () => {
    const onToggle = vi.fn();
    render(
      <>
        <AccordionItem
          title="FAQ"
          isOpen
          isDisabled
          ariaLabel="FAQ"
          onToggle={onToggle}
        >
          Answer
        </AccordionItem>
        <AvatarGroup
          members={[{ initials: "A" }, { initials: "B" }, { initials: "C" }]}
          maxVisible={1}
        />
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Settings", href: "/settings" },
            { label: "Profile" },
          ]}
        />
      </>,
    );

    fireEvent.click(screen.getByRole("checkbox"));
    expect(onToggle).toHaveBeenCalledWith(false);
    expect(screen.getByText("+2")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(screen.getByText("Profile")).toHaveAttribute("aria-current", "page");
  });

  it("renders button groups and callout actions", () => {
    const onSelect = vi.fn();
    const onAction = vi.fn();
    render(
      <>
        <ButtonGroup
          items={[
            { id: "one", label: "One" },
            { id: "two", label: "Two" },
          ]}
          selectedId="one"
          variant="primary"
          size="sm"
          onSelect={onSelect}
        />
        <CalloutAction
          message="Message"
          actionLabel="Act"
          variant="success"
          onAction={onAction}
        />
      </>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Two" }));
    fireEvent.click(screen.getByRole("button", { name: "Act" }));
    expect(onSelect).toHaveBeenCalledWith("two");
    expect(onAction).toHaveBeenCalledOnce();
  });

  it("renders empty state optional content", () => {
    const { rerender } = render(<EmptyState title="Empty" />);
    expect(screen.getByRole("status")).toHaveTextContent("Empty");

    rerender(
      <EmptyState
        title="Empty"
        description="Description"
        icon={<span>Icon</span>}
        action={<button type="button">Create</button>}
      />,
    );
    expect(screen.getByText("Description")).toBeInTheDocument();
    expect(screen.getByText("Icon")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Create" })).toBeInTheDocument();
  });

  it("renders form field hint and error states", () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <FormField label="Email" hint="Help" onChange={onChange} />,
    );
    expect(screen.getByText("Help")).toBeInTheDocument();

    rerender(
      <FormField label="Email" errorMessage="Invalid" onChange={onChange} />,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Invalid");
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "a@b.c" },
    });
    expect(onChange).toHaveBeenCalledWith("a@b.c");
  });

  it("renders input group label, prefix and suffix", () => {
    render(
      <InputGroup
        label="Price"
        prefix="$"
        suffix="USD"
        value="10"
        onChange={vi.fn()}
      />,
    );
    expect(screen.getByText("$")).toBeInTheDocument();
    expect(screen.getByText("USD")).toBeInTheDocument();
    expect(screen.getByLabelText("Price")).toBeInTheDocument();
  });

  it("handles list item interactions and disabled state", () => {
    const onClick = vi.fn();
    const { rerender } = render(
      <ListItem
        title="Item"
        description="Description"
        start={<span>Start</span>}
        end={<span>End</span>}
        onClick={onClick}
      />,
    );
    const item = screen.getByRole("button", { name: /Item/ });
    fireEvent.click(item);
    fireEvent.keyDown(item, { key: "Enter" });
    fireEvent.keyDown(item, { key: " " });
    fireEvent.keyDown(item, { key: "Escape" });
    expect(onClick).toHaveBeenCalledTimes(3);

    rerender(<ListItem title="Disabled" isDisabled onClick={onClick} />);
    expect(
      screen.getByText("Disabled").parentElement?.parentElement,
    ).toHaveAttribute("aria-disabled", "true");
  });

  it("renders navigation empty, horizontal and vertical states", () => {
    const { rerender } = render(<Navigation items={[]} />);
    expect(screen.getByRole("navigation")).toBeEmptyDOMElement();

    rerender(
      <Navigation
        items={[
          { label: "Home", href: "/" },
          { label: "Docs", href: "https://example.com" },
        ]}
        activeHref="/"
      />,
    );
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "Docs" })).toHaveAttribute(
      "target",
      "_blank",
    );

    rerender(
      <Navigation
        items={[{ label: "About", href: "/about" }]}
        orientation="vertical"
      />,
    );
    expect(screen.getByRole("link", { name: "About" })).not.toHaveAttribute(
      "target",
    );
  });

  it("renders search bar and submits its value", () => {
    const onChange = vi.fn();
    const onSubmit = vi.fn();
    render(
      <SearchBar
        ariaLabel="Search"
        value="query"
        onChange={onChange}
        onSubmit={onSubmit}
      />,
    );
    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: "new" },
    });
    fireEvent.submit(screen.getByRole("search"));
    expect(onChange).toHaveBeenCalledWith("new");
    expect(onSubmit).toHaveBeenCalledWith("query");

    cleanup();
    render(<SearchBar onSubmit={vi.fn()} />);
    fireEvent.submit(screen.getByRole("search"));
  });

  it("renders section heading optional content and alignments", () => {
    const { rerender } = render(<SectionHeading title="Title" />);
    expect(screen.getByRole("heading", { name: "Title" })).toBeInTheDocument();

    rerender(
      <SectionHeading
        title="Title"
        id="title"
        eyebrow="Eyebrow"
        subtitle="Subtitle"
        align="center"
        level={3}
        size="lg"
        action={<button type="button">Action</button>}
      />,
    );
    expect(screen.getByRole("heading", { level: 3 })).toHaveAttribute(
      "id",
      "title",
    );
    expect(screen.getByText("Eyebrow")).toBeInTheDocument();
    expect(screen.getByText("Subtitle")).toBeInTheDocument();

    rerender(
      <SectionHeading
        title="Title"
        align="start"
        action={<button type="button">Action</button>}
        subtitle="Subtitle"
      />,
    );
  });

  it("renders stat optional icon and description", () => {
    render(
      <Stat
        title="Users"
        value="42"
        description="This month"
        icon={<span>Icon</span>}
        variant="success"
      />,
    );
    expect(screen.getByText("42")).toBeInTheDocument();
    expect(screen.getByText("This month")).toBeInTheDocument();
  });

  it("renders stepper states and navigation", () => {
    const onStepClick = vi.fn();
    const steps = [
      { id: "one", label: "One", description: "First" },
      { id: "two", label: "Two" },
      { id: "three", label: "Three" },
    ];
    const { rerender } = render(
      <Stepper
        steps={steps}
        currentId="two"
        orientation="vertical"
        onStepClick={onStepClick}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: /One/ }));
    fireEvent.click(screen.getByRole("button", { name: /Two/ }));
    expect(onStepClick).toHaveBeenCalledTimes(2);

    rerender(<Stepper steps={steps} currentId="missing" />);
    expect(screen.getByText("One").closest("li")).toHaveAttribute(
      "aria-current",
      "step",
    );
  });

  it("renders tabs and toolbar", () => {
    const onChange = vi.fn();
    render(
      <>
        <Tabs
          items={[
            { id: "a", label: "A" },
            { id: "b", label: "B" },
          ]}
          activeId="a"
          variant="lifted"
          size="lg"
          onChange={onChange}
        />
        <Toolbar
          start={<span>Start</span>}
          end={<span>End</span>}
          variant="filled"
        />
      </>,
    );
    fireEvent.click(screen.getByRole("tab", { name: "B" }));
    expect(onChange).toHaveBeenCalledWith("b");
    expect(screen.getByRole("toolbar")).toHaveTextContent("Start");
  });
});

describe("interactive molecules", () => {
  it("handles pagination boundaries and page changes", () => {
    const onPageChange = vi.fn();
    const { rerender } = render(
      <Providers>
        <Pagination page={1} totalPages={3} onPageChange={onPageChange} />
      </Providers>,
    );
    expect(screen.getByRole("button", { name: "Anterior" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "2" }));
    expect(onPageChange).toHaveBeenCalledWith(2);

    rerender(
      <Providers>
        <Pagination
          page={3}
          totalPages={3}
          siblingCount={1}
          onPageChange={onPageChange}
        />
      </Providers>,
    );
    expect(screen.getByRole("button", { name: "Siguiente" })).toBeDisabled();
  });

  it("toggles the responsive menu internally and externally", () => {
    const onToggle = vi.fn();
    const { rerender } = render(
      <Providers>
        <ResponsiveMenu>
          <span>Menu content</span>
        </ResponsiveMenu>
      </Providers>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Abrir" }));
    expect(screen.getByText("Menu content")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Cerrar" }));
    expect(screen.queryByText("Menu content")).not.toBeInTheDocument();

    rerender(
      <Providers>
        <ResponsiveMenu
          isOpen
          onToggle={onToggle}
          toggle={<button type="button">Custom</button>}
        >
          <span>Controlled</span>
        </ResponsiveMenu>
      </Providers>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Custom" }));
    expect(onToggle).toHaveBeenCalledOnce();

    rerender(
      <Providers>
        <ResponsiveMenu toggle="Text toggle">
          <span>Text content</span>
        </ResponsiveMenu>
      </Providers>,
    );
    expect(screen.getByText("Text toggle")).toBeInTheDocument();
  });

  it("preserves a custom toggle event prevented by its consumer", () => {
    render(
      <Providers>
        <ResponsiveMenu
          isOpen={false}
          onToggle={vi.fn()}
          toggle={
            <button type="button" onClick={(event) => event.preventDefault()}>
              Prevented
            </button>
          }
        >
          Content
        </ResponsiveMenu>
      </Providers>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Prevented" }));
  });

  it("searches and selects languages, including the current language", () => {
    render(
      <Providers>
        <LanguageSelector compact />
      </Providers>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Seleccionar idioma" }));
    fireEvent.click(screen.getByRole("option", { name: /español/i }));
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Seleccionar idioma" }));
    fireEvent.click(screen.getByRole("option", { name: /inglés/i }));
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("closes the language selector on outside click and Escape", () => {
    render(
      <Providers>
        <LanguageSelector />
      </Providers>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Seleccionar idioma" }));
    fireEvent.mouseDown(document.body);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Seleccionar idioma" }));
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("searches and selects themes and closes on outside interactions", () => {
    const extraThemes = ["blue", "green", "purple", "orange"].map((name) => ({
      ...THEMES[0],
      name,
      manifest: {
        ...THEMES[0].manifest,
        id: name,
        name: `themes.${name}.name`,
        description: `themes.${name}.description`,
      },
    }));
    render(
      <Providers>
        <ThemeProvider
          themes={[...THEMES, ...extraThemes]}
          initialTheme="light"
        >
          <ThemeSelector />
        </ThemeProvider>
      </Providers>,
    );
    fireEvent.click(screen.getByRole("button", { name: /Seleccionar tema/ }));
    const search = screen.getByRole("searchbox", { name: "Buscar tema" });
    fireEvent.change(search, { target: { value: "dark" } });
    fireEvent.change(search, { target: { value: "" } });
    fireEvent.click(screen.getByRole("option", { name: /Oscuro/ }));
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Seleccionar tema/ }));
    fireEvent.pointerDown(document.body);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Seleccionar tema/ }));
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("handles theme selector resize and scroll placement", () => {
    render(
      <Providers>
        <ThemeSelector />
      </Providers>,
    );
    fireEvent.click(screen.getByRole("button", { name: /Seleccionar tema/ }));
    fireEvent.resize(window);
    fireEvent.scroll(window);
    fireEvent.click(screen.getByRole("button", { name: "Cerrar" }));
  });
});

describe("consent and guided tour", () => {
  const translations = CONSENT_TRANSLATIONS;

  it("renders no consent panel on the server", () => {
    const windowDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      "window",
    );
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: undefined,
    });
    try {
      expect(
        renderToString(<CookieConsent translations={translations} />),
      ).toContain("Settings");
    } finally {
      if (windowDescriptor !== undefined) {
        Object.defineProperty(globalThis, "window", windowDescriptor);
      }
    }
  });

  it("handles missing, invalid and valid saved consent", () => {
    const onPreferenceSaved = vi.fn();
    const view = render(
      <CookieConsent
        translations={translations}
        onPreferenceSaved={onPreferenceSaved}
      />,
    );
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Manage" }));
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onPreferenceSaved).toHaveBeenCalledOnce();
    expect(
      screen.getByRole("button", { name: "Settings" }),
    ).toBeInTheDocument();

    view.unmount();
    window.localStorage.setItem("satoshi-cookie-consent", "invalid");
    render(<CookieConsent translations={translations} />);
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    cleanup();
    window.localStorage.setItem(
      "satoshi-cookie-consent",
      JSON.stringify({ necessary: true, optional: true }),
    );
    render(<CookieConsent translations={translations} />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("handles invalid consent objects and settings reopening", () => {
    window.localStorage.setItem(
      "satoshi-cookie-consent",
      JSON.stringify({ necessary: true, optional: "yes" }),
    );
    render(<CookieConsent translations={translations} />);
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Necessary only" }));
    expect(
      screen.getByRole("button", { name: "Settings" }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Settings" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Necessary only" }));
  });

  it("logs consent read and save failures", () => {
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => undefined);
    vi.stubGlobal("localStorage", {
      clear: vi.fn(),
      getItem: vi.fn(() => {
        throw new Error("read");
      }),
      setItem: vi.fn(),
    });
    render(<CookieConsent translations={translations} />);
    expect(consoleError).toHaveBeenCalled();

    vi.stubGlobal("localStorage", {
      clear: vi.fn(),
      getItem: vi.fn(() => null),
      setItem: vi.fn(() => {
        throw new Error("write");
      }),
    });
    cleanup();
    render(<CookieConsent translations={translations} />);
    fireEvent.click(screen.getByRole("button", { name: "Accept all" }));
    expect(consoleError).toHaveBeenCalledTimes(2);
  });

  it("runs the guided tour through next, back, finish and skip", () => {
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    const target = document.createElement("div");
    target.id = "first";
    target.style.position = "absolute";
    document.body.append(target);

    render(
      <GuidedTour
        steps={[
          { targetId: "first", title: "First", description: "One" },
          { targetId: "second", title: "Second", description: "Two" },
        ]}
        translations={TOUR_TRANSLATIONS}
      />,
    );
    expect(screen.getByRole("dialog", { name: "First" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByRole("dialog", { name: "Second" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(screen.getByRole("dialog", { name: "First" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    fireEvent.click(screen.getByRole("button", { name: "Finish" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Open guide" }));
    fireEvent.click(screen.getAllByRole("button", { name: "Skip" })[1]);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("handles missing targets, Escape, disabled tours and saved completion", () => {
    const view = render(
      <GuidedTour
        steps={[
          {
            targetId: "missing",
            title: "Missing",
            description: "Missing target",
          },
        ]}
        translations={TOUR_TRANSLATIONS}
      />,
    );
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    view.unmount();
    render(
      <GuidedTour
        enabled={false}
        steps={[
          { targetId: "missing", title: "Disabled", description: "Disabled" },
        ]}
        translations={TOUR_TRANSLATIONS}
      />,
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    cleanup();
    window.localStorage.setItem("satoshi-guided-tour-completed", "completed");
    render(
      <GuidedTour
        steps={[{ targetId: "missing", title: "Saved", description: "Saved" }]}
        translations={TOUR_TRANSLATIONS}
      />,
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("covers empty tours and static target positioning", () => {
    const view = render(
      <GuidedTour steps={[]} translations={TOUR_TRANSLATIONS} />,
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    view.unmount();
    const target = document.createElement("div");
    target.id = "static-target";
    target.style.position = "static";
    document.body.append(target);
    render(
      <GuidedTour
        steps={[
          {
            targetId: "static-target",
            title: "Static",
            description: "Static target",
          },
        ]}
        translations={TOUR_TRANSLATIONS}
      />,
    );
    expect(screen.getByRole("dialog", { name: "Static" })).toBeInTheDocument();
    expect(target.style.position).toBe("relative");
    fireEvent.keyDown(document, { key: "Enter" });
    expect(screen.getByRole("dialog", { name: "Static" })).toBeInTheDocument();
  });

  it("logs guided tour storage failures", () => {
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => undefined);
    vi.stubGlobal("localStorage", {
      clear: vi.fn(),
      getItem: vi.fn(() => {
        throw new Error("read");
      }),
      setItem: vi.fn(),
    });
    render(
      <GuidedTour
        steps={[{ targetId: "missing", title: "Error", description: "Error" }]}
        translations={TOUR_TRANSLATIONS}
      />,
    );
    expect(consoleError).toHaveBeenCalled();

    vi.stubGlobal("localStorage", {
      clear: vi.fn(),
      getItem: vi.fn(() => null),
      setItem: vi.fn(() => {
        throw new Error("write");
      }),
    });
    cleanup();
    render(
      <GuidedTour
        steps={[{ targetId: "missing", title: "Error", description: "Error" }]}
        translations={TOUR_TRANSLATIONS}
      />,
    );
    fireEvent.click(screen.getAllByRole("button", { name: "Skip" })[1]);
    expect(consoleError).toHaveBeenCalledTimes(2);
  });
});
