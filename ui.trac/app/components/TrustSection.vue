<script setup lang="ts">
const checkItems = [
  "For over 12 years, Trac45 has been a leading provider of innovative tracking solutions.",
  "We deliver reliable, cutting-edge technology that transforms business operations.",
  "Our solutions are trusted across multiple industries to optimize fleet operations.",
];
</script>

<template>
  <!-- TRUST SECTION -->
  <section class="bg-base-200 py-20">
    <div class="max-w-7xl mx-auto w-full px-4">
      <!-- Section Title -->
      <div class="text-center mb-12">
        <h2 class="text-2xl font-semibold text-primary mb-8">
          Trusted by customers across various industries
        </h2>
      </div>

      <!-- Trust Content Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <!-- Left: Shield Icon -->
        <div class="flex justify-center">
          <div class="relative">
            <svg
              class="w-64 h-64"
              viewBox="0 0 200 220"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <!-- Shield Background -->
              <path
                d="M100 10 L170 40 L170 100 Q170 160 100 210 Q30 160 30 100 L30 40 Z"
                fill="#dbeafe"
                stroke="#2563eb"
                stroke-width="3"
              />
              <!-- Checkmark -->
              <path
                d="M70 100 L90 120 L130 70"
                stroke="#10b981"
                stroke-width="8"
                stroke-linecap="round"
                stroke-linejoin="round"
                fill="none"
              />
            </svg>
          </div>
        </div>

        <!-- Right: Trust Points -->
        <div class="space-y-6">
          <!-- Checkmark icon for trust points -->
          <div
            class="flex items-start gap-4"
            v-for="(checkItem, index) in checkItems"
            :key="index"
          >
            <div class="avatar">
              <div
                class="w-10 rounded-full bg-success/10 text-success flex justify-center items-center"
              >
                <Icon name="lucide:check-circle" class="size-6" />
              </div>
            </div>
            <div class="text-base text-base-content leading-relaxed">
              {{ checkItem }}
            </div>
          </div>

          <!-- CTA Button -->
          <div class="pt-4">
            <NuxtLink
              to="#"
              class="link link-primary text-lg font-semibold inline-flex items-center gap-2 hover:gap-3 transition-all"
            >
              {{ "Join Our Growing Clientele" }}
              <Icon name="lucide:arrow-right" class="text-2xl" />
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
