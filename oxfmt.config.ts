import { base } from "@mrsquaare/config/oxfmt/base";
import { defineConfig } from "oxfmt";

export default defineConfig({
  ...base,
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
});
