import { act, render, screen, waitFor } from "@testing-library/react";
import { StrictMode, useLayoutEffect, type ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const storageMocks = vi.hoisted(() => ({
  loadLanguagePreference: vi.fn(),
  saveLanguagePreference: vi.fn(),
}));

vi.mock("@libs/storage", () => storageMocks);

import { useLanguage } from "@libs/hooks";
import { TranslateProvider } from "@libs/providers";

const TRANSLATIONS_A = { es: { value: "A" } };
const TRANSLATIONS_B = { en: { value: "B" } };

function Probe(): ReactNode {
  const { language, t } = useLanguage();
  return <span>{`${language}:${t("value")}`}</span>;
}

function MarkLoaded(): ReactNode {
  const { setLanguage } = useLanguage();
  useLayoutEffect(() => {
    setLanguage("es");
  }, [setLanguage]);
  return null;
}

function deferred<T>(): {
  promise: Promise<T>;
  resolve: (value: T) => void;
  reject: (reason: unknown) => void;
} {
  let resolve!: (value: T) => void;
  let reject!: (reason: unknown) => void;
  const promise = new Promise<T>((resolvePromise, rejectPromise) => {
    resolve = resolvePromise;
    reject = rejectPromise;
  });
  return { promise, resolve, reject };
}

describe("TranslateProvider restoration edge cases", () => {
  beforeEach(() => {
    storageMocks.loadLanguagePreference.mockReset();
    storageMocks.saveLanguagePreference.mockReset();
  });

  it("falls back to the initial language when restoration rejects", async () => {
    storageMocks.loadLanguagePreference.mockRejectedValueOnce(
      new Error("storage failure"),
    );
    storageMocks.saveLanguagePreference.mockResolvedValueOnce(undefined);

    render(
      <TranslateProvider
        translations={TRANSLATIONS_A}
        initialLanguage="es"
        fallbackLanguage="es"
        languageEncryptionKey="test"
      >
        <Probe />
      </TranslateProvider>,
    );

    await waitFor(() => expect(screen.getByText("es:A")).toBeInTheDocument());
    await waitFor(() =>
      expect(storageMocks.saveLanguagePreference).toHaveBeenCalledWith(
        "es",
        "test",
      ),
    );
  });

  it("does not update or persist after an inactive restoration resolves", async () => {
    const pending = deferred<string | undefined>();
    storageMocks.loadLanguagePreference.mockReturnValueOnce(pending.promise);
    const view = render(
      <TranslateProvider
        translations={TRANSLATIONS_A}
        initialLanguage="es"
        fallbackLanguage="es"
        languageEncryptionKey="test"
      >
        <Probe />
      </TranslateProvider>,
    );

    await act(async () => {
      await Promise.resolve();
    });
    expect(storageMocks.saveLanguagePreference).not.toHaveBeenCalled();
    view.unmount();
    await act(async () => pending.resolve("es"));
    expect(storageMocks.saveLanguagePreference).not.toHaveBeenCalled();
  });

  it("uses the new configuration when a pending restoration completes", async () => {
    const pending = deferred<string | undefined>();
    storageMocks.loadLanguagePreference.mockReturnValueOnce(pending.promise);
    const view = render(
      <TranslateProvider
        translations={TRANSLATIONS_A}
        initialLanguage="es"
        fallbackLanguage="es"
        languageEncryptionKey="test"
      >
        <Probe />
      </TranslateProvider>,
    );

    view.rerender(
      <TranslateProvider
        translations={TRANSLATIONS_B}
        initialLanguage="en"
        fallbackLanguage="en"
        languageEncryptionKey="test"
      >
        <Probe />
      </TranslateProvider>,
    );

    await act(async () => pending.resolve("es"));
    expect(screen.getByText("en:B")).toBeInTheDocument();
  });

  it("avoids restoring an already-loaded matching state in StrictMode", async () => {
    storageMocks.loadLanguagePreference.mockResolvedValueOnce("es");
    storageMocks.saveLanguagePreference.mockResolvedValueOnce(undefined);

    render(
      <StrictMode>
        <TranslateProvider
          translations={TRANSLATIONS_A}
          initialLanguage="es"
          fallbackLanguage="es"
          languageEncryptionKey="test"
        >
          <Probe />
        </TranslateProvider>
      </StrictMode>,
    );

    await waitFor(() => expect(screen.getByText("es:A")).toBeInTheDocument());
  });

  it("returns the current state when restoration matches a loaded configuration", async () => {
    storageMocks.loadLanguagePreference.mockResolvedValueOnce("es");
    storageMocks.saveLanguagePreference.mockResolvedValueOnce(undefined);

    render(
      <TranslateProvider
        translations={TRANSLATIONS_A}
        initialLanguage="es"
        fallbackLanguage="es"
        languageEncryptionKey="test"
      >
        <MarkLoaded />
        <Probe />
      </TranslateProvider>,
    );

    await waitFor(() => expect(screen.getByText("es:A")).toBeInTheDocument());
  });
});
