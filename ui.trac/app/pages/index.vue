<script setup lang="ts">
import { MapPin as MapPinIcon, Building2 as BuildingOffice2Icon, ShieldCheck as ShieldCheckIcon, LifeBuoy as LifebuoyIcon, CheckCircle as CheckCircleIcon, Headphones as HeadphonesIcon } from "lucide-vue-next";
</script>

<style scoped>
/* Optional: Add smooth transitions */
.link {
  transition: gap 0.3s ease;
}
</style>

<template>
  <HeroSection />
  <StatsSection />
  <TrustSection />
  <SolutionsSection />
  <ValuePropositionSection />
  <Footer />

</template>
