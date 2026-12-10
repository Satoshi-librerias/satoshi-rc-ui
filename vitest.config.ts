import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const PROJECT_DIRECTORY = fileURLToPath(
  new URL("./projects/satoshi-ui/src", import.meta.url),
);
const LIBS_DIRECTORY = fileURLToPath(
  new URL("./projects/satoshi-ui/src/libs", import.meta.url),
);

/**
 * @description Configuracion de pruebas unitarias de la libreria.
 * @author Steveen Cues
 * @version 2.0.0
 */
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: /^@libs$/, replacement: `${LIBS_DIRECTORY}/index.ts` },
      { find: /^@libs\//, replacement: `${LIBS_DIRECTORY}/` },
      {
        find: /^@components$/,
        replacement: `${PROJECT_DIRECTORY}/components/index.ts`,
      },
      {
        find: /^@components\//,
        replacement: `${PROJECT_DIRECTORY}/components/`,
      },
      { find: /^@test\//, replacement: `${PROJECT_DIRECTORY}/test/` },
      { find: /^@\//, replacement: `${PROJECT_DIRECTORY}/` },
    ],
  },
  test: {
    environment: "jsdom",
    globals: true,
    pool: "threads",
    maxWorkers: 1,
    fileParallelism: false,
    setupFiles: ["./projects/satoshi-ui/test/setup/setup.ts"],
    include: ["projects/satoshi-ui/test/**/*.test.{ts,tsx}"],
    css: false,
    coverage: {
      provider: "v8",
      include: ["projects/satoshi-ui/src/**/*.{ts,tsx}"],
      exclude: [
        "projects/satoshi-ui/src/**/*.types.ts",
        "projects/satoshi-ui/src/**/types/**",
        "projects/satoshi-ui/src/**/index.ts",
        "projects/satoshi-ui/src/vite-env.d.ts",
      ],
      reporter: ["text", "text-summary", "html", "json"],
      thresholds: {
        statements: 100,
        branches: 100,
        functions: 100,
        lines: 100,
      },
    },
  },
});
