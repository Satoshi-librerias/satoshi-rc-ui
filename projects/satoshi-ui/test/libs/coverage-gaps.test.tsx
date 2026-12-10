import { webcrypto } from "node:crypto";

import { act, render, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  applyThemeToDocument,
  CustomThemeService,
  decryptText,
  encryptText,
  findTranslation,
  loadEncryptedPreference,
  loadThemePreference,
  persistTheme,
  resolveInitialTheme,
  ThemeProvider,
  TranslateProvider,
  useLanguage,
  useTheme,
} from "@libs";
import type {
  AppTheme,
  CustomThemeDefinition,
  TranslationCatalog,
} from "@libs";

const THEME: AppTheme = {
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

const CUSTOM_THEME: CustomThemeDefinition = {
  ...THEME,
  name: "brand",
  daisyUI: {
    colorScheme: "light",
    primary: "#2563eb",
    primaryContent: "#ffffff",
    secondary: "#7c3aed",
    secondaryContent: "#ffffff",
    accent: "#f59e0b",
    accentContent: "#ffffff",
    neutral: "#1f2937",
    neutralContent: "#ffffff",
    base100: "#ffffff",
    base200: "#f4f4f5",
    base300: "#e4e4e7",
    baseContent: "#18181b",
    info: "#0ea5e9",
    infoContent: "#ffffff",
    success: "#22c55e",
    successContent: "#ffffff",
    warning: "#eab308",
    warningContent: "#ffffff",
    error: "#ef4444",
    errorContent: "#ffffff",
  },
};

const SECOND_CUSTOM_THEME: CustomThemeDefinition = {
  ...CUSTOM_THEME,
  name: "second",
};

afterEach(() => {
  vi.unstubAllGlobals();
  document.head.replaceChildren();
});

describe("context guards", () => {
  it("throws when hooks are used outside providers", () => {
    expect(() => renderHook(() => useLanguage())).toThrow(
      "useLanguage must be used inside TranslateProvider.",
    );
    expect(() => renderHook(() => useTheme())).toThrow(
      "useTheme must be used inside ThemeProvider.",
    );
  });
});

describe("theme provider edge cases", () => {
  it("registers updates and rejects unavailable theme selections", () => {
    vi.stubGlobal("CSS", { supports: vi.fn(() => true) });
    const wrapper = ({ children }: { children: ReactNode }): ReactNode => (
      <ThemeProvider themes={[THEME]} initialTheme="light">
        {children}
      </ThemeProvider>
    );
    const hook = renderHook(() => useTheme(), { wrapper });

    act(() => {
      hook.result.current.registerTheme(CUSTOM_THEME);
      hook.result.current.registerTheme({
        ...CUSTOM_THEME,
        daisyUI: { ...CUSTOM_THEME.daisyUI, primary: "#000000" },
      });
      hook.result.current.registerTheme(SECOND_CUSTOM_THEME);
      hook.result.current.registerTheme(CUSTOM_THEME);
      hook.result.current.setTheme("brand");
      hook.result.current.setTheme("missing");
    });

    expect(hook.result.current.themeName).toBe("brand");
    expect(hook.result.current.themes).toHaveLength(3);
  });

  it("throws when no themes are configured", () => {
    expect(() =>
      render(
        <ThemeProvider themes={[]} initialTheme="missing">
          <span>Content</span>
        </ThemeProvider>,
      ),
    ).toThrow("ThemeProvider requires at least one theme.");
  });

  it("covers custom theme registration through the shared service", () => {
    vi.stubGlobal("CSS", { supports: vi.fn(() => true) });
    const service = new CustomThemeService();
    service.register(CUSTOM_THEME);
    expect(service.isRegistered("brand")).toBe(true);
  });
});

describe("translation edge cases", () => {
  it("handles undefined dictionaries, empty keys and string traversal", () => {
    const catalog: TranslationCatalog = {
      es: { greeting: "Hola", nested: { value: "Valor" } },
    };
    expect(findTranslation(undefined, "greeting")).toBeUndefined();
    expect(findTranslation(catalog.es, "")).toBeUndefined();
    expect(findTranslation(catalog.es, "greeting.value")).toBeUndefined();
    expect(findTranslation(catalog.es, "nested.value")).toBe("Valor");
  });

  it("covers server-side theme utilities", () => {
    const windowDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      "window",
    );
    const documentDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      "document",
    );
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: undefined,
    });
    Object.defineProperty(globalThis, "document", {
      configurable: true,
      value: undefined,
    });

    try {
      expect(resolveInitialTheme([THEME], "light")).toBe("light");
      expect(() => applyThemeToDocument("dark")).not.toThrow();
      expect(() => persistTheme("dark")).not.toThrow();
    } finally {
      if (windowDescriptor !== undefined) {
        Object.defineProperty(globalThis, "window", windowDescriptor);
      }
      if (documentDescriptor !== undefined) {
        Object.defineProperty(globalThis, "document", documentDescriptor);
      }
    }
  });
});

describe("encrypted preference edge cases", () => {
  it("returns undefined for missing encrypted values and themes", async () => {
    await expect(
      loadEncryptedPreference("missing", "secret"),
    ).resolves.toBeUndefined();
    await expect(
      loadThemePreference([THEME], "secret"),
    ).resolves.toBeUndefined();
  });

  it("handles an empty secret when crypto is available", async () => {
    const cryptoDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      "crypto",
    );
    try {
      Object.defineProperty(globalThis, "crypto", {
        configurable: true,
        value: webcrypto,
      });
      await expect(encryptText("value", "")).resolves.toBeUndefined();

      const encrypted = await encryptText("value", "secret");
      await expect(decryptText(encrypted ?? "", "")).resolves.toBeUndefined();
    } finally {
      if (cryptoDescriptor !== undefined) {
        Object.defineProperty(globalThis, "crypto", cryptoDescriptor);
      }
    }
  });

  it("handles crypto disappearing before payload operations", async () => {
    const cryptoApi = webcrypto;
    const cryptoDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      "crypto",
    );
    let reads = 0;
    try {
      Object.defineProperty(globalThis, "crypto", {
        configurable: true,
        get: () => {
          reads += 1;
          return reads <= 2 ? cryptoApi : undefined;
        },
      });

      await expect(encryptText("value", "secret")).resolves.toBeUndefined();
    } finally {
      if (cryptoDescriptor !== undefined) {
        Object.defineProperty(globalThis, "crypto", cryptoDescriptor);
      }
    }
  });

  it("returns undefined when encrypted payload decoding or decryption fails", async () => {
    vi.stubGlobal("crypto", webcrypto);
    await expect(
      decryptText("a.ciphertext", "secret"),
    ).resolves.toBeUndefined();
    const validIv = btoa(String.fromCharCode(...new Uint8Array(12)));
    await expect(
      decryptText(`${validIv}.a`, "secret"),
    ).resolves.toBeUndefined();

    const encrypted = await encryptText("value", "secret");
    const [iv, ciphertext] = (encrypted ?? "").split(".");
    const tampered = `${iv}.${ciphertext.slice(0, -2)}AA`;
    await expect(decryptText(tampered, "secret")).resolves.toBeUndefined();
  });

  it("returns undefined when crypto is unavailable", async () => {
    const cryptoDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      "crypto",
    );
    try {
      Object.defineProperty(globalThis, "crypto", {
        configurable: true,
        value: undefined,
      });
      await expect(encryptText("value", "secret")).resolves.toBeUndefined();
    } finally {
      if (cryptoDescriptor !== undefined) {
        Object.defineProperty(globalThis, "crypto", cryptoDescriptor);
      }
    }
  });
});

describe("TranslateProvider configuration changes", () => {
  it("uses the initial language while a changed configuration is pending", () => {
    const translationsA = { es: { value: "A" } };
    const translationsB = { en: { value: "B" } };
    const view = render(
      <TranslateProvider
        translations={translationsA}
        initialLanguage="es"
        fallbackLanguage="es"
        languageEncryptionKey="test"
      >
        <span>Content</span>
      </TranslateProvider>,
    );

    view.rerender(
      <TranslateProvider
        translations={translationsB}
        initialLanguage="en"
        fallbackLanguage="en"
        languageEncryptionKey="test"
      >
        <span>Content</span>
      </TranslateProvider>,
    );
  });
});
