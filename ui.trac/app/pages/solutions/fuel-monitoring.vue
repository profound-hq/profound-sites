<script setup lang="ts">
definePageMeta({
  title: "Fuel Monitoring Solution",
});
</script>

<template>
  <!--  HERO SECTION  -->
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

    <!-- Decorative Fuel Gauge Icon -->
    <div class="absolute top-20 right-20 opacity-10 hidden lg:block">
      <div
        class="w-64 h-64 rounded-full border-8 border-white flex items-center justify-center"
      >
        <Icon name="mdi:gauge" class="text-9xl" />
      </div>
    </div>

    <div class="max-w-7xl mx-auto relative z-10">
      <!-- Breadcrumb -->
      <div class="text-sm breadcrumbs mb-8">
        <ul>
          <li><a class="opacity-70 hover:opacity-100">Home</a></li>
          <li><a class="opacity-70 hover:opacity-100">Solutions</a></li>
          <li>FUEL MONITORING</li>
        </ul>
      </div>

      <div class="max-w-2xl">
        <h1 class="text-4xl lg:text-5xl font-bold mb-6">Fuel Monitoring</h1>
        <p class="text-lg opacity-90 mb-8">
          Track fuel usage and detect anomalies with 24/7 monitoring to reduce
          costs and improve efficiency
        </p>
        <button class="btn capitalize btn-lg btn-primary px-10">
          {{ "Get Started" }}
        </button>
      </div>
    </div>
  </section>

  <!-- FUEL MONITORING INFO  -->
  <section class="bg-base-100 py-10 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl lg:text-4xl font-bold mb-4">Fuel Monitoring</h2>
        <p class="text-lg text-base-content/70 max-w-3xl mx-auto">
          Reduce fuel costs and improve efficiency with real-time monitoring and
          analytics
        </p>
      </div>

      <!-- Three Feature Boxes -->
      <div class="space-y-6 max-w-4xl mx-auto">
        <!-- Fuel Consumption Tracking -->
        <div
          class="card bg-base-200 shadow-sm hover:shadow-md transition-shadow"
        >
          <div class="card-body">
            <h3 class="text-xl font-bold text-primary mb-2">
              Fuel Consumption Tracking
            </h3>
            <p class="text-base-content/70">
              Real-time monitoring of fuel usage across your entire fleet
            </p>
          </div>
        </div>

        <!-- Anomaly Detection -->
        <div
          class="card bg-base-200 shadow-sm hover:shadow-md transition-shadow"
        >
          <div class="card-body">
            <h3 class="text-xl font-bold text-primary mb-2">
              Anomaly Detection
            </h3>
            <p class="text-base-content/70">
              Instant alerts for unusual fuel consumption patterns and potential
              theft
            </p>
          </div>
        </div>

        <!-- Cost Saving Potential -->
        <div
          class="card bg-base-200 shadow-sm hover:shadow-md transition-shadow"
        >
          <div class="card-body">
            <h3 class="text-xl font-bold text-primary mb-2">
              Cost Saving Potential
            </h3>
            <p class="text-base-content/70">
              Identify opportunities to reduce fuel expenses and improve
              efficiency
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
  <!-- SOLUTIONS & BENEFITS      -->
  <section class="bg-white-100 py-10 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 justify-items-center">
        <!-- Solutions Column -->
        <div>
          <h2 class="text-3xl font-bold mb-10">Solutions</h2>
          <div class="space-y-6">
            <!-- Fuel Usage Insights -->
            <div class="flex items-start gap-4">
              <div
                class="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <Icon
                  name="mdi:chart-line-variant"
                  class="text-3xl text-[#0f2e52]"
                />
              </div>
              <div>
                <h3 class="font-bold text-lg mb-1">Fuel Usage Insights</h3>
              </div>
            </div>

            <!-- Anomaly Detection -->
            <div class="flex items-start gap-4">
              <div
                class="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <Icon name="mdi:alert-circle" class="text-3xl text-[#0f2e52]" />
              </div>
              <div>
                <h3 class="font-bold text-lg mb-1">Anomaly Detection</h3>
              </div>
            </div>

            <!-- Optimization Tools -->
            <div class="flex items-start gap-4">
              <div
                class="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <Icon name="mdi:gauge" class="text-3xl text-[#0f2e52]" />
              </div>
              <div>
                <h3 class="font-bold text-lg mb-1">Optimization Tools</h3>
              </div>
            </div>
          </div>
        </div>

        <!-- Benefits Column -->
        <div>
          <h2 class="text-3xl font-bold mb-10">Benefits</h2>
          <div class="space-y-6">
            <!-- Lower Fuel Costs -->
            <div class="flex items-start gap-4">
              <div
                class="bg-green-100 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <Icon name="mdi:currency-usd" class="text-3xl text-success" />
              </div>
              <div>
                <h3 class="font-bold text-lg mb-1">Lower Fuel Costs</h3>
              </div>
            </div>

            <!-- Eliminate Fuel Theft -->
            <div class="flex items-start gap-4">
              <div
                class="bg-green-100 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <Icon name="mdi:shield-check" class="text-3xl text-success" />
              </div>
              <div>
                <h3 class="font-bold text-lg mb-1">Eliminate Fuel Theft</h3>
              </div>
            </div>

            <!-- Reduce Operational Expenses -->
            <div class="flex items-start gap-4">
              <div
                class="bg-green-100 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <Icon name="mdi:trending-down" class="text-3xl text-success" />
              </div>
              <div>
                <h3 class="font-bold text-lg mb-1">
                  Reduce Operational Expenses
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- DETAILED KEY FEATURES-->
  <DetailedKeyFeatures />

  <!--   HOW WE HELP             -->
  <section class="bg-base-200 py-20 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl lg:text-4xl font-bold mb-4">How We Help</h2>
      </div>

      <div
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
      >
        <!-- Fuel Consumption Reports -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body items-center text-center">
            <div
              class="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:chart-line" class="text-4xl text-[#0f2e52]" />
            </div>
            <h3 class="card-title text-xl mb-3">Fuel Consumption Reports</h3>
            <p class="text-base-content/70">
              Detailed analytics on fuel usage patterns
            </p>
          </div>
        </div>

        <!-- Theft Detection -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body items-center text-center">
            <div
              class="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:shield-alert" class="text-4xl text-[#0f2e52]" />
            </div>
            <h3 class="card-title text-xl mb-3">Theft Detection</h3>
            <p class="text-base-content/70">
              Real-time alerts for suspicious fuel activities
            </p>
          </div>
        </div>

        <!-- Efficiency Optimization -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body items-center text-center">
            <div
              class="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:speedometer" class="text-4xl text-[#0f2e52]" />
            </div>
            <h3 class="card-title text-xl mb-3">Efficiency Optimization</h3>
            <p class="text-base-content/70">
              Recommendations to improve fuel efficiency
            </p>
          </div>
        </div>

        <!-- Cost Reduction -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body items-center text-center">
            <div
              class="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:currency-usd" class="text-4xl text-[#0f2e52]" />
            </div>
            <h3 class="card-title text-xl mb-3">Cost Reduction</h3>
            <p class="text-base-content/70">
              Identify and eliminate wasteful spending
            </p>
          </div>
        </div>

        <!-- Sustainability -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body items-center text-center">
            <div
              class="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:leaf" class="text-4xl text-[#0f2e52]" />
            </div>
            <h3 class="card-title text-xl mb-3">Sustainability</h3>
            <p class="text-base-content/70">
              Reduce carbon footprint and environmental impact
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA SECTION -->
  <CtaSection />
</template>

<style scoped>
/* Smooth transitions */
.card {
  transition: all 0.3s ease;
}
</style>
