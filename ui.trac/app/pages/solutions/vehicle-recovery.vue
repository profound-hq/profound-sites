<script setup lang="ts">
definePageMeta({
  title: "Vehicle Recovery Service",
});
</script>

<template>
  <!--   HERO SECTION            -->
  <section
    class="relative text-white py-10 px-20 overflow-hidden"
    style="
      background: linear-gradient(
        135deg,
        #1e4d7b 0%,
        #2563a8 50%,
        #3b7ec4 100%
      );
    "
  >
    <!-- Background Pattern with Circles -->
    <div class="absolute inset-0 opacity-10">
      <div
        class="absolute inset-0"
        style="
          background-image: radial-gradient(
            circle,
            rgba(255, 255, 255, 0.2) 2px,
            transparent 2px
          );
          background-size: 50px 50px;
        "
      ></div>
    </div>

    <!-- Decorative Shield Icon -->
    <div class="absolute top-20 right-20 opacity-20 hidden lg:block">
      <div class="relative w-64 h-64">
        <svg viewBox="0 0 200 220" fill="none" class="w-full h-full">
          <path
            d="M100 10 L170 40 L170 100 Q170 160 100 210 Q30 160 30 100 L30 40 Z"
            stroke="currentColor"
            stroke-width="3"
            fill="none"
          />
          <circle
            cx="100"
            cy="110"
            r="30"
            stroke="currentColor"
            stroke-width="3"
            fill="none"
          />
        </svg>
      </div>
    </div>

    <div class="max-w-7xl mx-auto relative z-10">
      <!-- Breadcrumb -->
      <div class="text-sm breadcrumbs mb-8">
        <ul>
          <li><a class="opacity-70 hover:opacity-100">Home</a></li>
          <li><a class="opacity-70 hover:opacity-100">Solutions</a></li>
          <li>VEHICLE RECOVERY</li>
        </ul>
      </div>

      <div class="max-w-2xl">
        <h1 class="text-4xl lg:text-5xl font-bold mb-6">Vehicle Recovery</h1>
        <p class="text-lg opacity-90 mb-8">
          Recover lost or stolen vehicles quickly with GPS-enabled tracking and
          24/7 recovery support
        </p>
        <button class="btn capitalize btn-lg btn-primary px-10">
          {{ "Get Started" }}
        </button>
      </div>
    </div>
  </section>

  <!--   SERVICE FEATURES        -->
  <section class="bg-base-200 py-20 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl lg:text-4xl font-bold mb-4">Service Features</h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- GPS-Powered Tracking -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body items-center text-center">
            <div
              class="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:map-marker" class="text-4xl text-[#0f2e52]" />
            </div>
            <h3 class="card-title text-xl mb-3">GPS-Powered Tracking</h3>
            <p class="text-base-content/70">
              Precise location tracking to pinpoint stolen vehicles anywhere
            </p>
          </div>
        </div>

        <!-- Rapid Recovery -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body items-center text-center">
            <div
              class="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:lightning-bolt" class="text-4xl text-[#0f2e52]" />
            </div>
            <h3 class="card-title text-xl mb-3">Rapid Recovery</h3>
            <p class="text-base-content/70">
              Swift response and recovery coordination with law enforcement
            </p>
          </div>
        </div>

        <!-- Trusted Performance -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body items-center text-center">
            <div
              class="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:medal" class="text-4xl text-[#0f2e52]" />
            </div>
            <h3 class="card-title text-xl mb-3">Trusted Performance</h3>
            <p class="text-base-content/70">
              Proven track record of successful vehicle recoveries
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- SOLUTIONS & BENEFITS      -->
  <section class="bg-base-100 py-20 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <!-- Solutions Column -->
        <div>
          <h2 class="text-3xl font-bold mb-10">Solutions</h2>
          <div class="space-y-6">
            <!-- Advanced GPS Recovery Tools -->
            <div
              class="flex items-center gap-4 p-4 bg-base-200 rounded-lg hover:bg-base-300 transition-colors"
            >
              <div
                class="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <Icon name="mdi:map-marker" class="text-2xl text-[#0f2e52]" />
              </div>
              <div>
                <h3 class="font-bold text-lg">Advanced GPS Recovery Tools</h3>
              </div>
            </div>

            <!-- Instant Alerts -->
            <div
              class="flex items-center gap-4 p-4 bg-base-200 rounded-lg hover:bg-base-300 transition-colors"
            >
              <div
                class="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <Icon name="mdi:bell-alert" class="text-2xl text-[#0f2e52]" />
              </div>
              <div>
                <h3 class="font-bold text-lg">Instant Alerts</h3>
              </div>
            </div>

            <!-- Recovery Support -->
            <div
              class="flex items-center gap-4 p-4 bg-base-200 rounded-lg hover:bg-base-300 transition-colors"
            >
              <div
                class="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <Icon name="mdi:shield-check" class="text-2xl text-[#0f2e52]" />
              </div>
              <div>
                <h3 class="font-bold text-lg">Recovery Support</h3>
              </div>
            </div>
          </div>
        </div>

        <!-- Benefits Column -->
        <div>
          <h2 class="text-3xl font-bold mb-10">Benefits</h2>
          <div class="space-y-6">
            <!-- Asset Theft Protection -->
            <div
              class="flex items-center gap-4 p-4 bg-base-200 rounded-lg hover:bg-base-300 transition-colors"
            >
              <div
                class="bg-green-100 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <Icon name="mdi:shield-lock" class="text-2xl text-success" />
              </div>
              <div>
                <h3 class="font-bold text-lg">Asset Theft Protection</h3>
              </div>
            </div>

            <!-- Business Disruption Minimization -->
            <div
              class="flex items-center gap-4 p-4 bg-base-200 rounded-lg hover:bg-base-300 transition-colors"
            >
              <div
                class="bg-green-100 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <Icon name="mdi:clock-alert" class="text-2xl text-success" />
              </div>
              <div>
                <h3 class="font-bold text-lg">
                  Business Disruption Minimization
                </h3>
              </div>
            </div>

            <!-- Efficient Vehicle Recovery -->
            <div
              class="flex items-center gap-4 p-4 bg-base-200 rounded-lg hover:bg-base-300 transition-colors"
            >
              <div
                class="bg-green-100 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <Icon name="mdi:lightning-bolt" class="text-2xl text-success" />
              </div>
              <div>
                <h3 class="font-bold text-lg">Efficient Vehicle Recovery</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- DETAILED KEY FEATURES -->
  <DetailedKeyFeatures />

  <!-- RELIABLE TRACKING -->
  <ReliableTraacking />

  <!--   HOW WE HELP             -->
  <section class="bg-base-100 py-20 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl lg:text-4xl font-bold mb-4">How We Help</h2>
      </div>

      <div
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
      >
        <!-- GPS Stolen Vehicle Location -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body">
            <div
              class="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:map-marker" class="text-3xl text-[#0f2e52]" />
            </div>
            <h3 class="card-title text-lg mb-2">GPS Stolen Vehicle Location</h3>
            <p class="text-base-content/70 text-sm">
              Real-time tracking to locate stolen assets quickly
            </p>
          </div>
        </div>

        <!-- Unauthorized Use Alerts -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body">
            <div
              class="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:bell-alert" class="text-3xl text-[#0f2e52]" />
            </div>
            <h3 class="card-title text-lg mb-2">Unauthorized Use Alerts</h3>
            <p class="text-base-content/70 text-sm">
              Instant notifications when vehicles are moved without
              authorization
            </p>
          </div>
        </div>

        <!-- Swift Recovery Support -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body">
            <div
              class="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:lightning-bolt" class="text-3xl text-[#0f2e52]" />
            </div>
            <h3 class="card-title text-lg mb-2">Swift Recovery Support</h3>
            <p class="text-base-content/70 text-sm">
              24/7 recovery coordination and law enforcement collaboration
            </p>
          </div>
        </div>

        <!-- Downtime Reduction -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body">
            <div
              class="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:clock-fast" class="text-3xl text-[#0f2e52]" />
            </div>
            <h3 class="card-title text-lg mb-2">Downtime Reduction</h3>
            <p class="text-base-content/70 text-sm">
              Minimize operational disruption with fast recovery
            </p>
          </div>
        </div>

        <!-- Financial Loss Minimization -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body">
            <div
              class="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:trending-down" class="text-3xl text-[#0f2e52]" />
            </div>
            <h3 class="card-title text-lg mb-2">Financial Loss Minimization</h3>
            <p class="text-base-content/70 text-sm">
              Protect your investment and reduce insurance claims
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA SECTION  -->
  <CtaSection />
</template>

<style scoped>
/* Smooth transitions */
.card {
  transition: all 0.3s ease;
}
</style>
