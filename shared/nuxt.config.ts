import { fileURLToPath } from "url";
import { dirname, join } from "path";
import tailwindcss from "@tailwindcss/vite";

const currentDir = dirname(fileURLToPath(import.meta.url));

export default defineNuxtConfig({
  devtools: { enabled: true },
  compatibilityDate: "2025-07-15",
  vite: {
    plugins: [tailwindcss()],
  },
  modules: [
    "@nuxt/content",
    "@nuxt/fonts",
    "@nuxt/hints",
    "@nuxt/icon",
    "@nuxt/image",
    "@nuxt/scripts",
    // "@nuxtjs/tailwindcss",
  ],
  css: [join(currentDir, "./app/assets/css/main.css")],
  // tailwindcss: {
  //   exposeConfig: true,
  //   viewer: true,
  //   postcss: {
  //     plugins: {
  //       "@tailwindcss/postcss": {
  //         optimize: true,
  //       },
  //     },
  //   },
  // },
});
