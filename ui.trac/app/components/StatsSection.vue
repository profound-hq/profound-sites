<script setup lang="ts">
const items = [
  {
    title: "Over 10,000",
    description: "Installations",
    icon: "lucide:map-pin",
  },
  {
    title: "serving 15+",
    description: "industries",
    icon: "lucide:building-2",
  },
  {
    title: "12+ Years",
    description: "Industry experience",
    icon: "lucide:shield-check",
  },
  {
    title: "24/7",
    description: "Customer support",
    icon: "lucide:headphones",
  },
];
</script>

<template>
  <section class="bg-base-100 py-10">
    <div class="max-w-7xl mx-auto w-full px-4">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div
          class="flex items-start gap-4"
          v-for="(item, index) in items"
          :key="index"
        >
          <div
            class="bg-blue-100 text-primary rounded-full w-16 h-16 flex items-center justify-center"
          >
            <Icon :name="item.icon" class="size-8 text-3xl" />
          </div>
          <div>
            <h3 class="text-lg font-bold">{{ item.title }}</h3>
            <p class="text-sm opacity-60">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
