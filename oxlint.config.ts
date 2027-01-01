import { base, react, tanstackRouter } from "@mrsquaare/config/oxlint";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [base, react, tanstackRouter],
  ignorePatterns: [
    ".agents/**",
    "**/dist/**",
    "apps/web/project.inlang/**",
    "apps/web/src/paraglide/**",
    "apps/web/src/routeTree.gen.ts",
    "apps/web/styled-system/**",
  ],
  plugins: [],
});
