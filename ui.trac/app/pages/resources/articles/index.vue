<script setup lang="ts">
import { formatDateString } from '@pro/shared/app/utils/time-utils';

definePageMeta({
  title: "Articles",
});
const { data: articles } = await useAsyncData('articles', () => {
  return queryCollection('content').all()
})

useSeoMeta({
  title: 'Fleet Management & Telematics Articles',
  description: 'Latest insights, tips, and best practices for fleet management and GPS telematics'
})

const sortedArticles = computed(() => {
  return articles.value?.sort((a, b) => {
    return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  }) || []
});
</script>

<template>
  <div class="min-h-screen/2 bg-base-100">
    <!-- Hero Section -->
    <div class="bg-linear-to-r from-primary to-primary-focus py-16">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl font-bold text-white mb-4">Fleet & Telematics Resources</h1>
        <p class="text-lg text-primary-content opacity-90">Expert insights to optimize your fleet operations</p>
      </div>
    </div>

    <!-- Articles Grid -->
    <div class="container mx-auto px-4 md:px-16 py-16">
      <div v-if="sortedArticles.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <NuxtLink v-for="article in sortedArticles" :key="article.path" :to="`/resources/articles${article.path}`"
          class="card bg-base-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
          <figure class="h-48 overflow-hidden">
            <img :src="article.image ?? '/images/placeholder.webp'" :alt="`${article.title} image`"
              class="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
          </figure>
          <div class="card-body">
            <h2 class="card-title text-lg text-primary line-clamp-2">{{ article.title }}</h2>
            <div class="flex justify-between gap-2">
              <span class="text-sm text-accent py-1 px-2 rounded-md max-w-30">{{ formatDateString(article.publishedAt)
                }}</span>
              <div class="flex justify-start gap-1 flex-nowrap flex-1">
                <template v-for="(tag, index) in article.tags">
                  <span v-if="index <= 1" :key="tag" class="badge badge-soft text-base-content/70">
                    {{ tag }}
                  </span>
                </template>
              </div>
            </div>
            <div>
              <p class="text-sm text-base-content/70 mt-2 line-clamp-2">{{ article.description }}</p>
            </div>
            <div class="mt-4 text-primary/60 font-semibold flex items-center justify-start">
              <span>Read More</span>
              <Icon name="lucide:arrow-right" class="inline-block ml-1" />
            </div>
          </div>
        </NuxtLink>
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-20">
        <div class="text-6xl mb-4">📚</div>
        <h3 class="text-2xl font-bold mb-2">No Articles Yet</h3>
        <p class="text-base-content/70">Check back soon for fleet management insights and best practices.</p>
      </div>
    </div>

    <!-- CTA SECTION -->
    <CtaSection />
  </div>
</template>
