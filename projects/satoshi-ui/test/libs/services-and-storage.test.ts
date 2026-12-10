import { webcrypto } from "node:crypto";

import { afterEach, describe, expect, it, vi } from "vitest";

import {
  CustomThemeService,
  decryptText,
  encryptText,
  getCryptoApi,
  getLocalStorage,
  loadEncryptedPreference,
  loadLanguagePreference,
  loadThemePreference,
  saveEncryptedPreference,
  saveLanguagePreference,
  saveThemePreference,
} from "@libs";
import type { AppTheme, CustomThemeDefinition } from "@libs";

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

afterEach(() => {
  vi.unstubAllGlobals();
  document.head.replaceChildren();
});

describe("cryptographic utilities", () => {
  it("returns the available crypto and storage APIs", () => {
    expect(getCryptoApi()).toBe(globalThis.crypto);
    expect(getLocalStorage()).toBe(window.localStorage);
  });

  it("returns undefined when crypto or storage access throws", () => {
    const cryptoDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      "crypto",
    );
    const storageDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      "localStorage",
    );

    Object.defineProperty(globalThis, "crypto", {
      configurable: true,
      get: () => {
        throw new Error("unavailable");
      },
    });
    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      get: () => {
        throw new Error("unavailable");
      },
    });

    expect(getCryptoApi()).toBeUndefined();
    expect(getLocalStorage()).toBeUndefined();

    if (cryptoDescriptor !== undefined) {
      Object.defineProperty(globalThis, "crypto", cryptoDescriptor);
    }
    if (storageDescriptor !== undefined) {
      Object.defineProperty(globalThis, "localStorage", storageDescriptor);
    }
  });

  it("encrypts and decrypts text with AES-GCM", async () => {
    vi.stubGlobal("crypto", webcrypto);

    const encrypted = await encryptText("secreto", "clave");

    expect(encrypted).toBeDefined();
    await expect(decryptText(encrypted ?? "", "clave")).resolves.toBe(
      "secreto",
    );
  });

  it("returns undefined for unavailable or invalid encryption inputs", async () => {
    vi.stubGlobal("crypto", undefined);

    await expect(encryptText("value", "key")).resolves.toBeUndefined();
    await expect(encryptText("value", "")).resolves.toBeUndefined();
    await expect(decryptText("invalid", "key")).resolves.toBeUndefined();
    await expect(decryptText("bad.bad.bad", "key")).resolves.toBeUndefined();
  });

  it("returns undefined when encrypted payload decoding fails", async () => {
    vi.stubGlobal("crypto", webcrypto);

    await expect(
      decryptText("!!!!.ciphertext", "key"),
    ).resolves.toBeUndefined();
    await expect(decryptText("AAAA.!!!!", "key")).resolves.toBeUndefined();
    await expect(decryptText("AAAA.BBBB", "key")).resolves.toBeUndefined();
  });
});

describe("encrypted preferences", () => {
  it("does not persist empty values or missing keys", async () => {
    await saveEncryptedPreference("key", "", "secret");
    await saveEncryptedPreference("key", "value", undefined);
    await saveEncryptedPreference("key", "value", "");

    expect(window.localStorage.getItem("key")).toBeNull();
  });

  it("does not persist when encryption is unavailable", async () => {
    vi.stubGlobal("crypto", undefined);
    await saveEncryptedPreference("key", "value", "secret");
    expect(window.localStorage.getItem("key")).toBeNull();
  });

  it("does not load preferences without an encryption key", async () => {
    await expect(
      loadEncryptedPreference("key", undefined),
    ).resolves.toBeUndefined();
    await expect(loadEncryptedPreference("key", "")).resolves.toBeUndefined();
  });

  it("persists and loads encrypted preferences", async () => {
    vi.stubGlobal("crypto", webcrypto);

    await saveEncryptedPreference("key", "value", "secret");
    await expect(loadEncryptedPreference("key", "secret")).resolves.toBe(
      "value",
    );
  });

  it("returns undefined when storage is unavailable", async () => {
    vi.stubGlobal("localStorage", undefined);

    await expect(
      saveEncryptedPreference("key", "value", "secret"),
    ).resolves.toBeUndefined();
    await expect(
      loadEncryptedPreference("key", "secret"),
    ).resolves.toBeUndefined();
  });

  it("handles storage exceptions without interrupting the application", async () => {
    const storage = {
      getItem: vi.fn(() => {
        throw new Error("storage failure");
      }),
      setItem: vi.fn(() => {
        throw new Error("storage failure");
      }),
    };
    vi.stubGlobal("localStorage", storage);

    await expect(
      saveEncryptedPreference("key", "value", "secret"),
    ).resolves.toBeUndefined();
    await expect(
      loadEncryptedPreference("key", "secret"),
    ).resolves.toBeUndefined();
  });

  it("loads only registered language and theme preferences", async () => {
    vi.stubGlobal("crypto", webcrypto);

    await saveLanguagePreference("es", "secret");
    await saveThemePreference("light", "secret");

    await expect(loadLanguagePreference(["es", "en"], "secret")).resolves.toBe(
      "es",
    );
    await expect(
      loadLanguagePreference(["en"], "secret"),
    ).resolves.toBeUndefined();
    await expect(loadThemePreference([THEME], "secret")).resolves.toBe("light");
    await expect(loadThemePreference([], "secret")).resolves.toBeUndefined();
  });
});

describe("CustomThemeService", () => {
  it("registers, updates, detects and unregisters custom themes", () => {
    vi.stubGlobal("CSS", {
      supports: vi.fn(() => true),
    });
    const service = new CustomThemeService();

    service.register(CUSTOM_THEME);
    expect(service.isRegistered("brand")).toBe(true);

    service.register({
      ...CUSTOM_THEME,
      daisyUI: { ...CUSTOM_THEME.daisyUI, primary: "#000000" },
    });
    expect(document.head.querySelector("style")).toHaveTextContent(
      'data-theme="brand"',
    );

    service.unregister("brand");
    expect(service.isRegistered("brand")).toBe(false);
    service.unregister("brand");
  });

  it("replaces an incompatible non-style element", () => {
    vi.stubGlobal("CSS", {
      supports: vi.fn(() => true),
    });
    const element = document.createElement("div");
    element.id = "daisyui-custom-theme-brand";
    document.head.append(element);

    new CustomThemeService().register(CUSTOM_THEME);

    expect(
      document.head.querySelector("style#daisyui-custom-theme-brand"),
    ).toBeInTheDocument();
  });

  it("rejects invalid names and CSS colors", () => {
    const service = new CustomThemeService();

    expect(() => service.register({ ...CUSTOM_THEME, name: "1brand" })).toThrow(
      "Invalid theme name",
    );
    expect(() => service.unregister("invalid name")).toThrow(
      "Invalid theme name",
    );
    expect(() => service.isRegistered("invalid name")).toThrow(
      "Invalid theme name",
    );

    vi.stubGlobal("CSS", undefined);
    expect(() => service.register(CUSTOM_THEME)).toThrow("Invalid CSS color");
  });
});
