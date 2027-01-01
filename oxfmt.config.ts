import { defineConfig } from "oxfmt";

export default defineConfig({
  ignorePatterns: [
    ".agents/**",
    "**/CHANGELOG.md",
    "apps/web/project.inlang/**",
    "!apps/web/project.inlang/settings.json",
    "apps/web/src/paraglide/**",
    "apps/web/src/routeTree.gen.ts",
    "apps/web/styled-system/**",
    "pnpm-lock.yaml",
  ],
  sortImports: {
    groups: [
      "type-import",
      ["value-builtin", "value-external"],
      "type-internal",
      "value-internal",
      ["type-parent", "type-sibling", "type-index"],
      ["value-parent", "value-sibling", "value-index"],
      "unknown",
    ],
    internalPattern: ["@/"],
    newlinesBetween: true,
    order: "asc",
  },
});
