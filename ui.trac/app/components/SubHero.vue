<script setup lang="ts">
import type { RouteRecordNormalized } from "vue-router";

const {} = defineProps<{
  title: string;
  decsription: string;
}>();

const breadcrumbs = computed(() => {
  const router = useRouter();
  const currentRoute = router.currentRoute.value.fullPath;
  const routes = router.getRoutes();

  const pathSegments = currentRoute
    .split("/")
    .filter(Boolean)
    .reduce(
      (acc, _, i, arr) => {
        acc.push("/" + arr.slice(0, i + 1).join("/"));
        return acc;
      },
      ["/"],
    );

  return pathSegments.reduce((acc: RouteRecordNormalized[], path) => {
    const match = routes.find((r) => r.path === path);
    if (match) {
      acc.push(match);
    }
    return acc;
  }, []);
});
</script>

<template>
  <!--  HERO SECTION  -->
  <section
    class="relative bg-primary text-white py-8 px-4 overflow-hidden"
    style="
      background: linear-gradient(
        135deg,
        #1e4d7b 0%,
        #2563a8 50%,
        #3b7ec4 100%
      );
    "
  >
    <div class="max-w-7xl mx-auto relative z-10">
      <!-- Breadcrumb -->
      <div class="text-sm breadcrumbs mb-8">
        <ul>
          <template v-for="(breadItem, index) in breadcrumbs" :key="index">
            <li v-if="index !== breadcrumbs.length - 1">
              <NuxtLink :to="breadItem.path">{{
                breadItem.meta?.title ?? "Missing"
              }}</NuxtLink>
            </li>
            <li v-else>{{ breadItem.meta?.title ?? "Missing" }}</li>
          </template>
        </ul>
      </div>

      <div class="max-w-2xl">
        <h1 class="text-4xl lg:text-6xl font-bold mb-6">{{ title }}</h1>
        <p class="text-lg lg:text-xl opacity-95 mb-8">
          {{ decsription }}
        </p>
      </div>

      <slot name="inner" />
    </div>
    <slot />
  </section>
</template>
