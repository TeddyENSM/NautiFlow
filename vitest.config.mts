import path from "node:path";
import { defineConfig } from "vitest/config";

// Les fonctions de validation sont pures ; le stockage utilise un Storage simulé.
export default defineConfig({
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } },
  test: {
    environment: "node",
    include: ["tests/unit/**/*.test.ts"],
    coverage: { include: ["src/lib/validation/**", "src/lib/storage/**"] },
  },
});
