import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@libs/utils", async () => {
  const actual =
    await vi.importActual<typeof import("@libs/utils")>("@libs/utils");

  return {
    ...actual,
    findThemeByName: vi.fn(() => undefined),
  };
});

import { ThemeProvider } from "@libs/providers";
import type { AppTheme } from "@libs";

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

describe("ThemeProvider fallback edge cases", () => {
  it("falls back to the first theme when active lookup is unavailable", () => {
    const view = render(
      <ThemeProvider themes={[THEME]} initialTheme="light">
        <span>Content</span>
      </ThemeProvider>,
    );

    expect(view.getByText("Content")).toBeInTheDocument();
  });
});
