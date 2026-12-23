import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "ghost-group-world",
    compatibilityDate: "2026-12-22",
    assets: {
      notFoundHandling: "single-page-application",
    },
    observability: {
      enabled: true,
      traces: { enabled: true },
    },
  },
});
