<script setup lang="ts">
definePageMeta({
  title: "Video Telematics Solution",
});
</script>

<template>
  <!-- HERO SECTION -->
  <section class="relative bg-[#1e4976] text-white py-20 px-4 overflow-hidden">
    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-10">
      <div
        class="absolute inset-0"
        style="
          background-image: radial-gradient(
            circle,
            rgba(255, 255, 255, 0.15) 2px,
            transparent 2px
          );
          background-size: 40px 40px;
        "
      ></div>
    </div>

    <!-- Decorative Video Camera Icon -->
    <div class="absolute top-20 right-20 opacity-20 hidden lg:block">
      <Icon name="mdi:video-outline" class="text-9xl" />
    </div>

    <div class="max-w-7xl mx-auto relative z-10">
      <!-- Breadcrumb -->
      <div class="text-sm breadcrumbs mb-8">
        <ul>
          <li><a class="opacity-70 hover:opacity-100">Home</a></li>
          <li><a class="opacity-70 hover:opacity-100">Solutions</a></li>
          <li>VIDEO TELEMATICS</li>
        </ul>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <!-- Left Content -->
        <div>
          <h1 class="text-4xl lg:text-5xl font-bold mb-6">Video Telematics</h1>
          <p class="text-lg opacity-90 mb-8">
            Combine video and telematics to enhance safety and accountability
            across your fleet
          </p>
          <button class="btn capitalize btn-lg btn-primary px-10">
            {{ "Get Started" }}
          </button>
        </div>

        <!-- Right Decorative Icon -->
        <div class="hidden md:flex justify-center">
          <div class="relative">
            <Icon name="mdi:video" class="text-9xl opacity-30" />
          </div>
        </div>
      </div>
    </div>
  </section>

  <!--   KEY FEATURES            -->
  <section class="bg-base-100 py-20 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl lg:text-4xl font-bold mb-4">Key Features</h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- Incident Review -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body items-center text-center">
            <div
              class="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:monitor" class="text-4xl text-[#1e4976]" />
            </div>
            <h3 class="card-title text-xl mb-3">Incident Review</h3>
            <p class="text-base-content/70">
              Comprehensive video footage for accident investigation and
              insurance claims
            </p>
          </div>
        </div>

        <!-- Enhanced Safety -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body items-center text-center">
            <div
              class="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:shield-check" class="text-4xl text-[#1e4976]" />
            </div>
            <h3 class="card-title text-xl mb-3">Enhanced Safety</h3>
            <p class="text-base-content/70">
              Monitor driver behavior and coach for improved safety performance
            </p>
          </div>
        </div>

        <!-- Regulatory Compliance -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body items-center text-center">
            <div
              class="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:check-circle" class="text-4xl text-[#1e4976]" />
            </div>
            <h3 class="card-title text-xl mb-3">Regulatory Compliance</h3>
            <p class="text-base-content/70">
              Meet industry standards with documented video evidence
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
            <!-- Dashboard Integration -->
            <div
              class="flex items-center gap-4 p-4 bg-base-200 rounded-lg hover:bg-base-300 transition-colors"
            >
              <div
                class="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <Icon
                  name="mdi:monitor-dashboard"
                  class="text-2xl text-[#1e4976]"
                />
              </div>
              <div>
                <h3 class="font-bold text-lg">Dashboard Integration</h3>
              </div>
            </div>

            <!-- Incident Analysis -->
            <div
              class="flex items-center gap-4 p-4 bg-base-200 rounded-lg hover:bg-base-300 transition-colors"
            >
              <div
                class="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <Icon name="mdi:eye" class="text-2xl text-[#1e4976]" />
              </div>
              <div>
                <h3 class="font-bold text-lg">Incident Analysis</h3>
              </div>
            </div>

            <!-- Driver Safety Monitoring -->
            <div
              class="flex items-center gap-4 p-4 bg-base-200 rounded-lg hover:bg-base-300 transition-colors"
            >
              <div
                class="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <Icon name="mdi:alert-circle" class="text-2xl text-[#1e4976]" />
              </div>
              <div>
                <h3 class="font-bold text-lg">Driver Safety Monitoring</h3>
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
                <Icon name="mdi:shield-check" class="text-2xl text-success" />
              </div>
              <div>
                <h3 class="font-bold text-lg">Improved Fleet Safety</h3>
              </div>
            </div>

            <!-- Reduced Liability -->
            <div
              class="flex items-center gap-4 p-4 bg-base-200 rounded-lg hover:bg-base-300 transition-colors"
            >
              <div
                class="bg-green-100 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <Icon name="mdi:check-circle" class="text-2xl text-success" />
              </div>
              <div>
                <h3 class="font-bold text-lg">Reduced Liability</h3>
              </div>
            </div>

            <!-- Increased Accountability -->
            <div
              class="flex items-center gap-4 p-4 bg-base-200 rounded-lg hover:bg-base-300 transition-colors"
            >
              <div
                class="bg-green-100 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <Icon name="mdi:video-check" class="text-2xl text-success" />
              </div>
              <div>
                <h3 class="font-bold text-lg">Increased Accountability</h3>
              </div>
            </div>

            <!-- Enhanced Compliance -->
            <div
              class="flex items-center gap-4 p-4 bg-base-200 rounded-lg hover:bg-base-300 transition-colors"
            >
              <div
                class="bg-green-100 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <Icon name="mdi:check-circle" class="text-2xl text-success" />
              </div>
              <div>
                <h3 class="font-bold text-lg">Enhanced Compliance</h3>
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

  <!--   HOW WE HELP (3 Cards)   -->
  <section class="bg-base-200 py-20 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl lg:text-4xl font-bold mb-4">How We Help</h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <!-- Real-time Incident Monitoring -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body items-center text-center">
            <div
              class="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:monitor" class="text-4xl text-[#1e4976]" />
            </div>
            <h3 class="card-title text-xl mb-3">
              Real-time Incident Monitoring
            </h3>
            <p class="text-base-content/70">
              Live alerts and instant access to critical events
            </p>
          </div>
        </div>

        <!-- Driver Accountability -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body items-center text-center">
            <div
              class="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:video-account" class="text-4xl text-[#1e4976]" />
            </div>
            <h3 class="card-title text-xl mb-3">Driver Accountability</h3>
            <p class="text-base-content/70">
              Video evidence for coaching and performance reviews
            </p>
          </div>
        </div>

        <!-- Safety Compliance -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body items-center text-center">
            <div
              class="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:check-circle" class="text-4xl text-[#1e4976]" />
            </div>
            <h3 class="card-title text-xl mb-3">Safety Compliance</h3>
            <p class="text-base-content/70">
              Maintain regulatory standards with video documentation
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!--   HOW WE HELP (5 Cards)   -->
  <section class="bg-base-100 py-20 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl lg:text-4xl font-bold mb-4">How We Help</h2>
      </div>

      <div
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
      >
        <!-- Real-time Incident Monitoring -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body">
            <div
              class="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:monitor" class="text-3xl text-[#1e4976]" />
            </div>
            <h3 class="card-title text-lg mb-2">
              Real-time Incident Monitoring
            </h3>
            <p class="text-base-content/70 text-sm">
              Live alerts and instant access to critical events
            </p>
          </div>
        </div>

        <!-- Driver Accountability -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body">
            <div
              class="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:video-account" class="text-3xl text-[#1e4976]" />
            </div>
            <h3 class="card-title text-lg mb-2">Driver Accountability</h3>
            <p class="text-base-content/70 text-sm">
              Video evidence for coaching and performance reviews
            </p>
          </div>
        </div>

        <!-- Safety Compliance -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body">
            <div
              class="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:check-circle" class="text-3xl text-[#1e4976]" />
            </div>
            <h3 class="card-title text-lg mb-2">Safety Compliance</h3>
            <p class="text-base-content/70 text-sm">
              Maintain regulatory standards with video documentation
            </p>
          </div>
        </div>

        <!-- Risk Identification -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body">
            <div
              class="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:eye" class="text-3xl text-[#1e4976]" />
            </div>
            <h3 class="card-title text-lg mb-2">Risk Identification</h3>
            <p class="text-base-content/70 text-sm">
              Proactive detection of unsafe driving behaviors
            </p>
          </div>
        </div>

        <!-- Dispute Resolution -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body">
            <div
              class="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4"
            >
              <Icon name="mdi:shield-check" class="text-3xl text-[#1e4976]" />
            </div>
            <h3 class="card-title text-lg mb-2">Dispute Resolution</h3>
            <p class="text-base-content/70 text-sm">
              Clear video evidence for insurance and legal matters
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
