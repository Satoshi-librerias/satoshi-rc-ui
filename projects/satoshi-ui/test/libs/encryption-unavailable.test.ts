import { describe, expect, it, vi } from "vitest";

vi.mock("@libs/utils", async () => {
  const actual =
    await vi.importActual<typeof import("@libs/utils")>("@libs/utils");

  return {
    ...actual,
    getCryptoApi: vi.fn(() => undefined),
  };
});

import { decryptText, encryptText } from "@libs/services";

describe("encryption without a crypto API", () => {
  it("returns undefined for encryption and decryption", async () => {
    await expect(encryptText("value", "secret")).resolves.toBeUndefined();
    await expect(decryptText("value", "secret")).resolves.toBeUndefined();
  });
});
