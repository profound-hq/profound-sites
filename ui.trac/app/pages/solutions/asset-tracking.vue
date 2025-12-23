<script setup lang="ts">
definePageMeta({
  title: "Asset & Vehicle Tracking",
});
</script>

<template>
  <!--   HERO SECTION            -->
  <SubHero
    title="Asset Tracking"
    decsription="Take full control of your fleet with real-time GPS tracking, advanced analytics, and comprehensive monitoring solutions"
  >
    <!-- Background Stars/Dots Pattern -->
    <div class="absolute inset-0 opacity-20">
      <div
        class="absolute inset-0"
        style="
          background-image: radial-gradient(
            circle,
            rgba(255, 255, 255, 0.1) 1px,
            transparent 1px
          );
          background-size: 30px 30px;
        "
      ></div>
    </div>
    <!-- Decorative Car Icon -->
    <div class="absolute top-20 right-20 opacity-10 hidden lg:block">
      <div
        class="w-64 h-64 rounded-full border-8 border-white flex items-center justify-center"
      >
        <Icon name="lucide:car-front" class="text-9xl" />
      </div>
    </div>
    <div class="px-2 md:pl-18">
      <button class="btn btn-lg btn-primary rounded-lg px-8 capitalize">
        {{ "Get Started" }}
      </button>
    </div>
  </SubHero>

  <!-- ADVANCED GPS SECTION -->
  <section class="bg-base-100 py-20 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-12">
        <h2 class="text-3xl lg:text-4xl font-bold mb-6">
          Take Control of Your Fleet with Trac45's GPS Solutions
        </h2>
        <div class="max-w-4xl mx-auto space-y-4 text-base-content/70 text-left">
          <p>
            Our advanced tracking system provides real-time visibility and
            data-driven insights.
          </p>
          <p>
            Monitor locations, analyze driver behavior, optimize routes, and get
            instant alerts.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- COMPREHENSIVE SERVICES -->
  <ComprehensiveServices />

  <!-- COMPREHENSIVE TRACKING -->
  <ComprehensiveTracking />

  <!--  DETAILED KEY FEATURES -->
  <DetailedKeyFeatures />

  <!-- RELIABLE TRACKING -->
  <ReliableTraacking />

  <!-- HOW WE HELP YOUR BUSINESS -->
  <section class="bg-base-100 py-20 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl lg:text-4xl font-bold mb-4">
          How We Help Your Business
        </h2>
      </div>

      <!-- Statistics Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- 45% Improved Visibility -->
        <div class="card bg-base-200 shadow-lg">
          <div class="card-body items-center text-center">
            <h3 class="text-5xl font-bold text-primary mb-2">45%</h3>
            <h4 class="font-bold text-lg mb-2">Improved Visibility</h4>
            <p class="text-sm text-base-content/70">
              Enhanced real-time visibility and operational control
            </p>
          </div>
        </div>

        <!-- 60% Driver Safety -->
        <div class="card bg-base-200 shadow-lg">
          <div class="card-body items-center text-center">
            <h3 class="text-5xl font-bold text-primary mb-2">60%</h3>
            <h4 class="font-bold text-lg mb-2">Driver Safety</h4>
            <p class="text-sm text-base-content/70">
              Significant improvement in driver safety metrics
            </p>
          </div>
        </div>

        <!-- 30% Cost Reduction -->
        <div class="card bg-base-200 shadow-lg">
          <div class="card-body items-center text-center">
            <h3 class="text-5xl font-bold text-primary mb-2">30%</h3>
            <h4 class="font-bold text-lg mb-2">Cost Reduction</h4>
            <p class="text-sm text-base-content/70">
              Average reduction in operational costs
            </p>
          </div>
        </div>

        <!-- 90% Faster Recovery -->
        <div class="card bg-base-200 shadow-lg">
          <div class="card-body items-center text-center">
            <h3 class="text-5xl font-bold text-primary mb-2">90%</h3>
            <h4 class="font-bold text-lg mb-2">Faster Recovery</h4>
            <p class="text-sm text-base-content/70">
              Quicker vehicle recovery with smart systems
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA SECTION -->
  <CtaSection />
</template>
