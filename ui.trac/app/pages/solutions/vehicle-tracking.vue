<script setup lang="ts">
</script>

<template>
  <div class="min-h-screen bg-base-100">
    <!-- Navbar -->
    <Navbar />
    <!--   HERO SECTION            -->
    <section class="relative text-white py-10 px-20 overflow-hidden"
        style="background: linear-gradient(135deg, #1e4d7b 0%, #2563a8 50%, #3b7ec4 100%);">
      <div class="max-w-7xl mx-auto">
        <!-- Breadcrumb -->
        <div class="text-sm breadcrumbs mb-6">
          <ul>
            <li><a class="opacity-70 hover:opacity-100">Home</a></li>
            <li><a class="opacity-70 hover:opacity-100">Solutions</a></li>
            <li>VEHICLE TRACKING</li>
          </ul>
        </div>

        <div class="max-w-2xl">
          <h1 class="text-4xl lg:text-5xl font-bold mb-6">
            Vehicle Tracking
          </h1>
          <p class="text-lg opacity-90 mb-8">
            Take full control of your fleet with real-time GPS tracking, advanced analytics, and comprehensive monitoring solutions.
          </p>
          <button class="btn capitalize btn-lg btn-primary px-10">
              {{ 'Get Started' }}
          </button> 
        </div>
      </div>
    </section>
    
   <!-- ADVANCED GPS SECTION -->
      <section class="bg-base-100 py-20 px-4">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-3xl lg:text-4xl font-bold mb-6">
            Take Control of Your Fleet with Trac45's GPS Solutions
          </h2>
          <div class="max-w-4xl mx-auto space-y-4 text-base-content/70 text-left">
            <p>Our advanced tracking system provides real-time visibility and data-driven insights.</p>
            <p>Monitor locations, analyze driver behavior, optimize routes, and get instant alerts.</p>
          </div>
        </div>
      </div>
    </section>
    <GpsSection />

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

    <!-- Footer -->
    <Footer />
  </div>
</template>
