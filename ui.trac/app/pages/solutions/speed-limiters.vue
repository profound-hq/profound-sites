<script setup lang="ts">
definePageMeta({
  title: "Speed Governor & Limiters",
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

    <!-- Decorative Speed Limit Icon -->
    <div class="absolute top-20 right-20 opacity-10 hidden lg:block">
      <div
        class="w-64 h-64 rounded-full border-8 border-white flex items-center justify-center"
      >
        <Icon name="mdi:speedometer" class="text-9xl" />
      </div>
    </div>

    <div class="max-w-7xl mx-auto relative z-10">
      <!-- Breadcrumb -->
      <div class="text-sm breadcrumbs mb-8">
        <ul>
          <li><a class="opacity-70 hover:opacity-100">Home</a></li>
          <li><a class="opacity-70 hover:opacity-100">Solutions</a></li>
          <li>SPEED LIMITERS</li>
        </ul>
      </div>

      <div class="max-w-2xl">
        <h1 class="text-4xl lg:text-5xl font-bold mb-6">Speed Limiters</h1>
        <p class="text-lg opacity-90 mb-8">
          Promote safety and compliance with adjustable speed controls that
          protect your drivers, vehicles, and bottom line
        </p>
        <button class="btn capitalize btn-lg btn-primary px-10">
          {{ "Get Started" }}
        </button>
      </div>
    </div>
  </section>

  <!-- RELIABLE TRACKING SOLUTIONS -->
  <section class="bg-base-100 py-16 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-12 max-w-4xl mx-auto">
        <h2 class="text-3xl lg:text-4xl font-bold mb-6">
          Reliable Tracking Solutions
        </h2>
        <p class="text-lg text-base-content/80 leading-relaxed">
          Track45's speed limiter technology integrates seamlessly with our
          fleet management platform, providing you with complete control over
          vehicle speeds while maintaining optimal operational efficiency.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        <!-- Safe -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body items-center text-center py-10">
            <div
              class="w-20 h-20 rounded-full flex items-center justify-center mb-4"
              style="background-color: rgba(37, 99, 168, 0.1)"
            >
              <Icon
                name="mdi:shield-outline"
                class="text-5xl"
                style="color: #2563a8"
              />
            </div>
            <h3 class="text-xl font-bold mb-3">Safe</h3>
            <p class="text-base-content/70 text-sm">
              Protect your drivers and assets
            </p>
          </div>
        </div>

        <!-- Compliant -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body items-center text-center py-10">
            <div
              class="w-20 h-20 rounded-full flex items-center justify-center mb-4"
              style="background-color: rgba(16, 185, 129, 0.1)"
            >
              <Icon
                name="mdi:check-circle-outline"
                class="text-5xl"
                style="color: #10b981"
              />
            </div>
            <h3 class="text-xl font-bold mb-3">Compliant</h3>
            <p class="text-base-content/70 text-sm">
              Meet regulatory requirements
            </p>
          </div>
        </div>

        <!-- Cost-Effective -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body items-center text-center py-10">
            <div
              class="w-20 h-20 rounded-full flex items-center justify-center mb-4"
              style="background-color: rgba(37, 99, 168, 0.1)"
            >
              <Icon
                name="mdi:trending-down"
                class="text-5xl"
                style="color: #2563a8"
              />
            </div>
            <h3 class="text-xl font-bold mb-3">Cost-Effective</h3>
            <p class="text-base-content/70 text-sm">
              Reduce accidents and insurance
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- SOLUTIONS & BENEFITS -->
  <section class="bg-base-100 py-20 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <!-- Solutions Column -->
        <div>
          <h2 class="text-3xl font-bold mb-10">Solutions</h2>
          <div class="space-y-6">
            <!-- Dashboard Integration -->
            <div
              class="flex items-center gap-4 p-4 bg-base-200 rounded-lg hover:bg-base-300 transition-colors"
            >
              <div
                class="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <Icon name="mdi:speedometer" class="text-3xl" />
              </div>
              <div>
                <h3 class="font-semibold text-lg">Adjustable Speed Controls</h3>
              </div>
            </div>

            <!-- Incident Analysis -->
            <div
              class="flex items-center gap-4 p-4 bg-base-200 rounded-lg hover:bg-base-300 transition-colors"
            >
              <div
                class="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <Icon name="mdi:account-group" class="text-3xl" />
              </div>
              <div>
                <h3 class="font-semibold text-lg">
                  Driver Compliance Monitoring
                </h3>
              </div>
            </div>

            <!-- Driver Safety Monitoring -->
            <div
              class="flex items-center gap-4 p-4 bg-base-200 rounded-lg hover:bg-base-300 transition-colors"
            >
              <div
                class="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <Icon name="mdi:shield" class="text-3xl" />
              </div>
              <div>
                <h3 class="font-semibold text-lg">Integrated Fleet Safety</h3>
              </div>
            </div>
          </div>
        </div>

        <!-- Benefits Column -->
        <div>
          <h2 class="text-3xl font-bold mb-10">Benefits</h2>
          <div class="space-y-6">
            <!-- Improved Fleet Safety -->
            <div
              class="flex items-center gap-4 p-4 bg-base-200 rounded-lg hover:bg-base-300 transition-colors"
            >
              <div
                class="bg-green-100 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <Icon name="mdi:shield-check" class="text-3xl" />
              </div>
              <div>
                <h3 class="font-semibold text-lg">Enhanced Road Safety</h3>
              </div>
            </div>

            <!-- Reduced Liability -->
            <div
              class="flex items-center gap-4 p-4 bg-base-200 rounded-lg hover:bg-base-300 transition-colors"
            >
              <div
                class="bg-green-100 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <Icon name="mdi:check-circle" class="text-3xl" />
              </div>
              <div>
                <h3 class="font-semibold text-lg">Regulatory Compliance</h3>
              </div>
            </div>

            <!-- Increased Accountability -->
            <div
              class="flex items-center gap-4 p-4 bg-base-200 rounded-lg hover:bg-base-300 transition-colors"
            >
              <div
                class="bg-green-100 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <Icon name="mdi:trending-down" class="text-3xl" />
              </div>
              <div>
                <h3 class="font-semibold text-lg">Reduced Accident Costs</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!--DETAILED KEY FEATURES-->
  <DetailedKeyFeatures />

  <!-- HOW WE HELP -->
  <section class="bg-base-200 py-16 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl lg:text-4xl font-bold mb-4">How We Help</h2>
      </div>

      <div
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
      >
        <!-- Speed Control Systems -->
        <div
          class="card bg-base-100 border border-base-300 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body">
            <div
              class="bg-base-200 w-16 h-16 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:speedometer" class="text-5xl text-primary" />
            </div>
            <h3 class="card-title text-xl mb-3">Speed Control Systems</h3>
            <p class="text-base-content/70">
              Programmable limits tailored to your fleet needs
            </p>
          </div>
        </div>

        <!-- Driver Compliance Monitoring -->
        <div
          class="card bg-base-100 border border-base-300 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body">
            <div
              class="bg-base-200 w-16 h-16 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:account-group" class="text-5xl text-primary" />
            </div>
            <h3 class="card-title text-xl mb-3">
              Driver Compliance Monitoring
            </h3>
            <p class="text-base-content/70">
              Track and ensure adherence to speed policies
            </p>
          </div>
        </div>

        <!-- Accident Risk Reduction -->
        <div
          class="card bg-base-100 border border-base-300 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body">
            <div
              class="bg-base-200 w-16 h-16 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:chart-line" class="text-5xl text-primary" />
            </div>
            <h3 class="card-title text-xl mb-3">Accident Risk Reduction</h3>
            <p class="text-base-content/70">
              Significantly lower incident rates and insurance costs
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- STATISTICS SECTION -->
  <section
    class="relative text-white py-16 px-4"
    style="
      background: linear-gradient(
        135deg,
        #1e4d7b 0%,
        #2563a8 50%,
        #3b7ec4 100%
      );
    "
  >
    <div class="max-w-7xl mx-auto">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <!-- 40% Reduction -->
        <div class="stat bg-transparent">
          <div class="stat-value text-5xl font-bold mb-2">40%</div>
          <div class="stat-desc text-white text-base opacity-90">
            Reduction in Speeding Incidents
          </div>
        </div>

        <!-- 25% Lower Premiums -->
        <div class="stat bg-transparent">
          <div class="stat-value text-5xl font-bold mb-2">25%</div>
          <div class="stat-desc text-white text-base opacity-90">
            Lower Insurance Premiums
          </div>
        </div>

        <!-- 50% Fewer Accidents -->
        <div class="stat bg-transparent">
          <div class="stat-value text-5xl font-bold mb-2">50%</div>
          <div class="stat-desc text-white text-base opacity-90">
            Fewer Accidents
          </div>
        </div>

        <!-- 100% Compliance -->
        <div class="stat bg-transparent">
          <div class="stat-value text-5xl font-bold mb-2">100%</div>
          <div class="stat-desc text-white text-base opacity-90">
            Regulatory Compliance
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
