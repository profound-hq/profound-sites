<script setup lang="ts">
definePageMeta({
  title: "Home",
});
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
