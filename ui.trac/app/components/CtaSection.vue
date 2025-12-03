<script setup lang="ts"> 
</script>

<template>

    <!-- ========================= -->
    <section class="bg-[#0f2e52] text-white py-20 px-4">
      <div class="max-w-6xl mx-auto text-center">
        <h2 class="text-3xl lg:text-4xl font-bold mb-6">
          LET'S HELP YOU GROW!
        </h2>
        <p class="text-lg opacity-90 mb-10">
          Start saving on fuel costs today with Track45's advanced monitoring solutions
        </p>

        <!-- Contact Info -->
        <div class="flex flex-col md:flex-row justify-center items-center gap-8 mb-10">
          
          <!-- Call -->
          <div class="flex items-center gap-3">
            <Icon name="mdi:phone" class="text-2xl" />
            <div class="text-left">
              <div class="text-sm opacity-80">Call</div>
              <div class="font-semibold">1-800-TRACK45</div>
            </div>
          </div>

          <!-- Email -->
          <div class="flex items-center gap-3">
            <Icon name="mdi:email" class="text-2xl" />
            <div class="text-left">
              <div class="text-sm opacity-80">Email</div>
              <div class="font-semibold">contact@trac45.com</div>
            </div>
          </div>

          <!-- Address -->
          <div class="flex items-center gap-3">
            <Icon name="mdi:map-marker" class="text-2xl" />
            <div class="text-left">
              <div class="text-sm opacity-80">Address</div>
              <div class="font-semibold">123 Fleet Street</div>
            </div>
          </div>

        </div>

        <button class="btn bg-red-600 hover:bg-red-700 text-white border-none rounded-md px-12">
          GET STARTED TODAY
        </button>
      </div>
    </section>

</template>