// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@nuxt/ui"],
  css: ["~/assets/css/main.css"],
  ssr: false,
  app: {
    head: {
      title: "Blink",
      viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"
    },
  },
});
