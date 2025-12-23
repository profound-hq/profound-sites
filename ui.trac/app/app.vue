<script setup lang="ts">
// const colorMode = useColorMode();
// const config = useRuntimeConfig();

// const baseUrl = config.public.baseUrl;
// const color = computed(() =>
//   colorMode.value === "dark" ? "#12447f" : "white",
// );

const route = useRoute();

const description =
  "GPS & Asset Tracking, Fleet Management, Fuel Monitoring & Logisticd/Transportation IOT and Management";
const baseTitle = `Trac45 - ${description}`;
const currentTitle = computed(() => {
  const pageTitle = route.meta?.title ?? ("" as string);
  return `${pageTitle} :: ${baseTitle}`;
});

useHead({
  meta: [
    { charset: "utf-8" },
    { name: "viewport", content: "width=device-width, initial-scale=1" },
    { key: "theme-color", name: "theme-color", content: "#12447f" },
  ],
  link: [{ rel: "icon", href: "/favicon.ico" }],
  htmlAttrs: {
    lang: "en",
  },
});

useSeoMeta({
  title: currentTitle.value,
  description,
  ogTitle: currentTitle.value,
  ogDescription: description,
  // ogImage: `${baseUrl}/images/og_image.png`,
  // twitterImage: `${baseUrl}/images/og_image.png`,
  twitterCard: "summary_large_image",
});
</script>

<template>
  <NuxtLoadingIndicator />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
