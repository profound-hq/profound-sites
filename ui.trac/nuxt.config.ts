export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  extends: ["../shared"],
  site: {
    url: "https://www.trac45.com",
    name: "Trac45 - Asset/Vehicle Tracking Solution, Fleet Management, Vehicle Recovery, Video Telematics & Fuel Monitoring",
  },
  fonts: {
    local: {},
    // families: [
    //   {
    //     preload: true,
    //     name: "Deltha",
    //     provider: "local",
    //     src: "/fonts/Deltha_Regular.woff2",
    //   },
    // ],
  },
});
