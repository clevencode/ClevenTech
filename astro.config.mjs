import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://cleventech.pages.dev",
  trailingSlash: "always",
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "ht",
        locales: {
          ht: "ht",
          fr: "fr",
        },
      },
    }),
  ],
});
