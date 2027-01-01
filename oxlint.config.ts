import { base } from "@mrsquaare/config/oxlint/base";
import { react } from "@mrsquaare/config/oxlint/react";
import { tanstackRouter } from "@mrsquaare/config/oxlint/tanstack-router";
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
