<script setup lang="ts">
type SolutionLink = {
  title: string;
  description: string;
  image?: string;
  path: string;
};
const solutions: SolutionLink[] = [
  {
    title: "Asset & Vehicle Tracking",
    description: "Real-time GPS tracking with comprehensive fleet insights",
    path: "/solutions/asset-tracking",
    image: "/images/trac45-feature-assets.webp",
  },
  {
    title: "Fleet Management",
    description:
      "Optimize routes, reduce costs, and improve operational efficiency",
    path: "/solutions/fleet-management",
    image: "/images/trac45-feature-fleet.webp",
  },
  {
    title: "Fuel Monitoring",
    description:
      "Reduce fuel waste and track consumption with advanced analytics",
    path: "/solutions/fuel-monitoring",
    image: "/images/trac45-feature-fuel.webp",
  },
];
</script>

<template>
  <!-- SOLUTIONS SECTION -->
  <section class="bg-base-100 py-20">
    <div class="max-w-7xl mx-auto w-full px-4">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <p class="text-primary text-sm font-semibold uppercase tracking-wider mb-4">
          {{ "Solutions" }}
        </p>
        <h2 class="text-4xl lg:text-5xl font-bold text-base-content mb-6">
          See better. Operate smarter
        </h2>
        <p class="text-lg text-base-content/70 max-w-3xl mx-auto">
          {{
            "Innovative technology that transforms business operations and enhances efficiency"
          }}
        </p>
      </div>
      <!-- Solutions Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="card bg-base-200 shadow-sm hover:shadow-xl transition-shadow" v-for="(item, index) in solutions"
          :key="index">
          <figure class="h-52 overflow-hidden container mx-auto relative">
            <img class="w-full h-52 object-cover" :src="item.image" />
            <figcaption class="bg-linear-to-br from-blue-600 to-red-300 w-full size-full absolute top-0 left-0 p-4 opacity-90 hover:opacity-70"></figcaption>
          </figure>
          <div class="card-body">
            <h3 class="card-title text-primary text-2xl mb-3">
              {{ item.title }}
            </h3>
            <p class="text-base-content/70 mb-4">
              {{ item.description }}
            </p>
            <div class="card-actions justify-start">
              <NuxtLink :to="item.path" class="btn btn-ghost btn-accent inline-flex items-center gap-2">
                {{ "Explore" }}
                <Icon name="lucide:chevron-right" class="text-lg" />
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
