// @ts-check
import { defineConfig } from "astro/config";

import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "tailwindcss";
import autoprefixer from "autoprefixer";

import { template } from "./src/settings";

// https://astro.build/config
export default defineConfig({
    integrations: [react(), sitemap()],
    vite: {
        css: {
            postcss: {
                plugins: [tailwindcss(), autoprefixer()],
            },
        },
    },
    site: template.website_url,
    base: template.base,
});
