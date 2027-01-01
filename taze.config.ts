import { defineConfig } from "taze";

export default defineConfig({
  exclude: ["@sandwich-ui/styled-system"],
  includeLocked: true,
  recursive: true,
});
