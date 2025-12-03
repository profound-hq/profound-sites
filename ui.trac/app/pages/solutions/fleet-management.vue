<script setup lang="ts">
</script>

<template>
  <div class="min-h-screen bg-base-100">
    <!-- Navbar -->
    <Navbar />
    
    <!-- HERO SECTION -->
    <section class="relative text-white py-10 px-20 overflow-hidden"
        style="background: linear-gradient(135deg, #1e4d7b 0%, #2563a8 50%, #3b7ec4 100%);"
      >
      <div class="max-w-7xl mx-auto">
        <!-- Breadcrumb -->
        <div class="text-sm breadcrumbs mb-8">
          <ul>
            <li><a class="opacity-70 hover:opacity-100">Home</a></li>
            <li><a class="opacity-70 hover:opacity-100">Solutions</a></li>
            <li>Fleet Management</li>
          </ul>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Left Content -->
          <div>
            <h1 class="text-4xl lg:text-5xl font-bold mb-6">
              Fleet Management
            </h1>
            <p class="text-lg opacity-90 mb-8">
              Advanced tracking and management solutions for your fleet operations
            </p>
            <button class="btn capitalize btn-lg btn-primary px-10">
              {{ 'Get Started' }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- ADVANCED GPS SECTION -->
    <GpsSection />

     <section class="bg-base-100 py-8 px-4">
      <div class="max-w-7xl mx-auto">

        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold">Our Comprehensive Services</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-16">
          
          <!-- VEHICLE TRACKING -->
          <div class="card bg-base-200 shadow-lg hover:shadow-xl">
            <div class="card-body items-center text-center">
              <Icon name="mdi:map-marker-radius" class="text-5xl text-primary mb-4" />
              <h3 class="card-title text-lg">Vehicle Tracking</h3>
              <p class="text-sm text-base-content/70">Real-time GPS tracking</p>
            </div>
          </div>

          <!-- SPEED LIMITERS -->
          <div class="card bg-base-200 shadow-lg hover:shadow-xl">
            <div class="card-body items-center text-center">
              <Icon name="mdi:speedometer" class="text-5xl text-primary mb-4" />
              <h3 class="card-title text-lg">Speed Limiters</h3>
              <p class="text-sm text-base-content/70">Automated speed control</p>
            </div>
          </div>

          <!-- VEHICLE RECOVERY -->
          <div class="card bg-base-200 shadow-lg hover:shadow-xl">
            <div class="card-body items-center text-center">
              <Icon name="mdi:car-wrench" class="text-5xl text-primary mb-4" />
              <h3 class="card-title text-lg">Vehicle Recovery</h3>
              <p class="text-sm text-base-content/70">Fast recovery & theft protection</p>
            </div>
          </div>

          <!-- FUEL MONITORING -->
          <div class="card bg-base-200 shadow-lg hover:shadow-xl">
            <div class="card-body items-center text-center">
              <Icon name="mdi:gas-station" class="text-5xl text-primary mb-4" />
              <h3 class="card-title text-lg">Fuel Monitoring</h3>
              <p class="text-sm text-base-content/70">Track fuel usage</p>
            </div>
          </div>

          <!-- VIDEO TELEMATICS -->
          <div class="card bg-base-200 shadow-lg hover:shadow-xl">
            <div class="card-body items-center text-center">
              <Icon name="mdi:video" class="text-5xl text-primary mb-4" />
              <h3 class="card-title text-lg">Video Telematics</h3>
              <p class="text-sm text-base-content/70">Advanced camera systems</p>
            </div>
          </div>
        </div>
      </div>
    </section>

     <!-- COMPREHENSIVE SERVICES -->
    <ComprehensiveServices />

    <!-- COMPREHENSIVE TRACKING -->
    <ComprehensiveTracking />

    

    <!--   DETAILED KEY FEATURES   -->
    <DetailedKeyFeatures />

    <!-- RELIABLE TRACKING -->
    <ReliableTraacking />

    <!-- HOW WE HELP YOUR BUSINESS -->
<section class="bg-base-200 py-20 px-4">
  <div class="max-w-7xl mx-auto">
    <div class="text-center mb-16">
      <h2 class="text-3xl lg:text-4xl font-bold mb-4">
        How We Help Your Business
      </h2>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">

      <!-- Route Optimization -->
      <div class="card bg-base-100 shadow-lg">
        <div class="card-body">
          <Icon name="mdi:routes" class="text-5xl text-primary mb-3" />
          <h3 class="card-title text-xl mb-3">Route Optimization</h3>
          <p class="text-base-content/70">
            Intelligent routing reduces travel time and fuel consumption while
            improving customer satisfaction through timely deliveries.
          </p>
        </div>
      </div>

      <!-- Maintenance Scheduling -->
      <div class="card bg-base-100 shadow-lg">
        <div class="card-body">
          <Icon name="mdi:calendar-clock" class="text-5xl text-primary mb-3" />
          <h3 class="card-title text-xl mb-3">Maintenance Scheduling</h3>
          <p class="text-base-content/70">
            Proactive maintenance scheduling prevents costly breakdowns and
            extends vehicle lifespan through data-driven insights.
          </p>
        </div>
      </div>

      <!-- Compliance Management -->
      <div class="card bg-base-100 shadow-lg">
        <div class="card-body">
          <Icon name="mdi:clipboard-check" class="text-5xl text-primary mb-3" />
          <h3 class="card-title text-xl mb-3">Compliance Management</h3>
          <p class="text-base-content/70">
            Automated compliance tracking ensures adherence to regulations with
            comprehensive reporting and alert systems.
          </p>
        </div>
      </div>

    </div>
  </div>
</section>
<!-- CTA SECTION -->
       <CtaSection />

    <!-- Footer -->
    <Footer />
  </div>
</template>

