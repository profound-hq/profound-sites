<script setup lang="ts">
import { 
  MapPin as MapPinIcon, 
  Building2 as BuildingOffice2Icon, 
  ShieldCheck as ShieldCheckIcon,
  Headphones as HeadphonesIcon
} from "lucide-vue-next";
</script>

<template>
  <section class="bg-base-100 py-10">
    <div class="max-w-7xl mx-auto w-full px-4">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

        <div class="flex items-start gap-4">
          <div class="bg-blue-100 text-primary rounded-full w-16 h-16 flex items-center justify-center">
            <MapPinIcon class="w-8 h-8" />
          </div>
          <div>
            <h3 class="text-lg font-bold">Over 10,000 installations</h3>
            <p class="text-sm opacity-60">nationwide</p>
          </div>
        </div>

        <div class="flex items-start gap-4">
          <div class="bg-blue-100 text-primary rounded-full w-16 h-16 flex items-center justify-center">
            <BuildingOffice2Icon class="w-8 h-8" />
          </div>
          <div>
            <h3 class="text-lg font-bold">Serving 100+</h3>
            <p class="text-sm opacity-60">industries</p>
          </div>
        </div>

        <div class="flex items-start gap-4">
          <div class="bg-blue-100 text-primary rounded-full w-16 h-16 flex items-center justify-center">
            <ShieldCheckIcon class="w-8 h-8" />
          </div>
          <div>
            <h3 class="text-lg font-bold">12+ years</h3>
            <p class="text-sm opacity-60">industry experience</p>
          </div>
        </div>

        <div class="flex items-start gap-4">
          <div class="bg-blue-100 text-primary rounded-full w-16 h-16 flex items-center justify-center">
            <HeadphonesIcon class="w-8 h-8" />
          </div>
          <div>
            <h3 class="text-lg font-bold">24/7</h3>
            <p class="text-sm opacity-60">customer support</p>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>
