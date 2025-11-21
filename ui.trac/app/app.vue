<script setup lang="ts">
// const colorMode = useColorMode();
// const config = useRuntimeConfig();

// const baseUrl = config.public.baseUrl;
// const color = computed(() =>
//   colorMode.value === "dark" ? "#12447f" : "white",
// );

const route = useRoute();
const baseTitle = "Plott - A POI & Personnel monitoring platform";
const currentTitle = computed(() => {
  const pageTitle = route.meta?.title ?? ("Missing" as string);
  return `${pageTitle} :: ${baseTitle}`;
});

useHead({
  meta: [
    { charset: "utf-8" },
    { name: "viewport", content: "width=device-width, initial-scale=1" },
    // { key: "theme-color", name: "theme-color", content: color },
  ],
  link: [{ rel: "icon", href: "/favicon.ico" }],
  htmlAttrs: {
    // lang: "en",
  },
});

const description = "A POI & Personnel monitoring platform";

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
