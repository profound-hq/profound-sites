<script setup lang="ts">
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
            <svg class="w-64 h-64" viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg">
              <!-- Shield Background -->
              <path d="M100 10 L170 40 L170 100 Q170 160 100 210 Q30 160 30 100 L30 40 Z" fill="#dbeafe"
                stroke="#2563eb" stroke-width="3" />
              <!-- Checkmark -->
              <path d="M70 100 L90 120 L130 70" stroke="#10b981" stroke-width="8" stroke-linecap="round"
                stroke-linejoin="round" fill="none" />
            </svg>
          </div>
        </div>

        <!-- Right: Trust Points -->
        <div class="space-y-6">

          <!-- Checkmark icon for trust points -->
          <div class="flex items-start gap-4">
            <div class="bg-success/10 text-success rounded-full w-12 h-12 flex items-center justify-center">
              <CheckCircleIcon class="w-6 h-6" />
            </div>
            <p class="text-base text-base-content leading-relaxed">
              For over 12 years, Trac45 has been a leading provider of innovative tracking solutions.
            </p>
          </div>

          <div class="flex items-start gap-4">
            <div class="bg-success/10 text-success rounded-full w-12 h-12 flex items-center justify-center">
              <CheckCircleIcon class="w-6 h-6" />
            </div>
            <p class="text-base text-base-content leading-relaxed">
              We deliver reliable, cutting-edge technology that transforms business operations.
            </p>
          </div>

          <div class="flex items-start gap-4">
            <div class="bg-success/10 text-success rounded-full w-12 h-12 flex items-center justify-center">
              <CheckCircleIcon class="w-6 h-6" />
            </div>
            <p class="text-base text-base-content leading-relaxed">
              Our solutions are trusted across multiple industries to optimize fleet operations.
            </p>
          </div>

          <!-- CTA Button -->
          <div class="pt-4">
            <a href="#"
              class="link link-primary text-lg font-semibold inline-flex items-center gap-2 hover:gap-3 transition-all">
              Join Our Growing Clientele
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd"
                  d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  clip-rule="evenodd" />
              </svg>
            </a>
          </div>

        </div>

      </div>

    </div>
  </section>
  </template>