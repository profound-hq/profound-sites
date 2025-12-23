<script setup lang="ts"></script>

<template>
  <section
    class="relative text-white overflow-hidden"
    style="
      background: linear-gradient(
        135deg,
        #1e4d7b 0%,
        #2563a8 50%,
        #3b7ec4 100%
      );
    "
  >
    <div class="max-w-7xl mx-auto w-full px-4 py-14 relative">
      <div class="max-w-xl">
        <h1 class="text-5xl lg:text-6xl font-bold leading-tight mb-6">
          {{ "Operate at a Whole New Level" }}
        </h1>
        <p class="text-lg opacity-90 mb-10">
          {{
            "Lower fuel costs, boost efficiency, track your equipment, and more. All on one platform"
          }}
        </p>

        <div class="flex flex-wrap gap-4">
          <a
            href="/get-started"
            class="btn btn-lg btn-secondary hover:btn-accent text-white rounded-xl px-10"
          >
            {{ "Get Started" }}
          </a>
          <a
            href="/pricing"
            class="btn btn-lg btn-outline text-white border-white rounded-xl px-10 hover:bg-white hover:text-accent"
          >
            {{ "Pricing" }}
          </a>
        </div>
      </div>
    </div>
    <!-- Background Decorative Elements -->
    <div class="absolute inset-0 pointer-events-none">
      <!-- Top Right Circles -->
      <svg
        class="absolute top-16 lg:top-20 right-16 lg:right-32 w-48 h-48 lg:w-64 lg:h-64 opacity-20"
        viewBox="0 0 200 200"
      >
        <circle
          cx="100"
          cy="100"
          r="90"
          stroke="white"
          stroke-width="2"
          stroke-dasharray="8 8"
          fill="none"
        />
        <circle
          cx="100"
          cy="100"
          r="60"
          stroke="white"
          stroke-width="2"
          stroke-dasharray="8 8"
          fill="none"
        />
        <circle
          cx="100"
          cy="100"
          r="30"
          stroke="white"
          stroke-width="2"
          fill="none"
        />
      </svg>

      <!-- Bottom Right Truck -->
      <div
        class="absolute bottom-32 lg:bottom-1 right-[35%] lg:right-[20%] opacity-70"
      >
        <svg
          class="absolute bottom-32 lg:bottom-30 right-20 lg:right-40 w-56 h-32 lg:w-72 lg:h-40 opacity-15"
          viewBox="0 0 300 120"
          fill="none"
        >
          <!-- Truck cargo -->
          <rect
            x="20"
            y="40"
            width="140"
            height="55"
            rx="8"
            stroke="white"
            stroke-width="2.5"
          />
          <!-- Truck cabin -->
          <rect
            x="160"
            y="50"
            width="80"
            height="45"
            rx="8"
            stroke="white"
            stroke-width="2.5"
          />
          <!-- Wheels -->
          <circle
            cx="70"
            cy="100"
            r="15"
            stroke="white"
            stroke-width="2.5"
            fill="none"
          />
          <circle
            cx="70"
            cy="100"
            r="8"
            stroke="white"
            stroke-width="2"
            fill="none"
          />
          <circle
            cx="200"
            cy="100"
            r="15"
            stroke="white"
            stroke-width="2.5"
            fill="none"
          />
          <circle
            cx="200"
            cy="100"
            r="8"
            stroke="white"
            stroke-width="2"
            fill="none"
          />
        </svg>
      </div>
    </div>

    <svg viewBox="0 0 1440 120" class="w-full">
      <path
        d="M0,64 C240,96 480,96 720,64 C960,32 1200,32 1440,64 L1440,120 L0,120 Z"
        fill="white"
      />
    </svg>
  </section>
</template>
