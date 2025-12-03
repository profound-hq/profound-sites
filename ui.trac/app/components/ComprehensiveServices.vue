<script setup lang="ts">
</script>

<template>

    <!-- CORE FEATURES -->
    <section class="bg-[#0f2744] text-white py-20 px-4">
      <div class="max-w-7xl mx-auto">

        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold">Core Features</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">

          <!-- Route Optimization -->
          <div class="card bg-[#1a3a5c] text-white">
            <div class="card-body">
              <Icon name="mdi:routes" class="text-4xl text-red-500 mb-4" />
              <h3 class="card-title text-xl mb-3">Route Optimization</h3>
              <p class="text-white/80">
                AI-powered route planning that cuts fuel costs and delivery times.
              </p>
            </div>
          </div>

          <!-- Predictive Maintenance -->
          <div class="card bg-[#1a3a5c] text-white">
            <div class="card-body">
              <Icon name="mdi:wrench" class="text-4xl text-red-500 mb-4" />
              <h3 class="card-title text-xl mb-3">Predictive Maintenance</h3>
              <p class="text-white/80">
                Anticipate repairs earlier and reduce downtime.
              </p>
            </div>
          </div>

          <!-- Compliance Monitoring -->
          <div class="card bg-[#1a3a5c] text-white">
            <div class="card-body">
              <Icon name="mdi:clipboard-check" class="text-4xl text-red-500 mb-4" />
              <h3 class="card-title text-xl mb-3">Compliance Monitoring</h3>
              <p class="text-white/80">
                Automatically stay compliant with industry regulations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
</template>