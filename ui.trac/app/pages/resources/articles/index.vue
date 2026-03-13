<script setup lang="ts">
import { formatDateString } from '@pro/shared/app/utils/time-utils';

definePageMeta({
  title: "Articles",
});

const search = ref('');
const page = ref(1);
const pageSize = 12;
const skipCount = computed(() => (page.value - 1) * pageSize);

const { data: totalCount } = await useAsyncData(() => {
  return queryCollection('content')
    .count()
});
const hasNext = computed(() => (totalCount.value ?? 0) > page.value * pageSize)
const { data: articles } = await useAsyncData('articles', () => {
  return queryCollection('content')
  .where('title', 'LIKE', `%${search.value}%`)
  .limit(pageSize)
  .skip(skipCount.value)
  .all()
}, {
  watch: [search]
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

    <!--   HERO SECTION            -->
    <SubHero title="Fleet & Telematics Resources" decsription="Expert insights to optimize your fleet operations">
      <!-- Background Stars/Dots Pattern -->
      <div class="absolute inset-0 opacity-20">
        <div class="absolute inset-0" style="
          background-image: radial-gradient(
            circle,
            rgba(255, 255, 255, 0.1) 1px,
            transparent 1px
          );
          background-size: 30px 30px;
        "></div>
      </div>
      <!-- Decorative Car Icon -->
      <div class="absolute top-20 right-20 opacity-10 hidden lg:block">
        <div class="w-64 h-64 rounded-full border-8 border-white flex items-center justify-center">
          <Icon name="lucide:newspaper" class="text-9xl" />
        </div>
      </div>
    </SubHero>

    <!-- Articles Grid -->
    <div class="container mx-auto px-4 md:px-16 py-8">
      <div class="mb-6 md:mb-12 w-full md:max-w-2xl mx-auto">
        <label class="input input-lg md:input-xl input-bordered rounded-lg md:rounded-xl w-full">
          <Icon name="lucide:search" class="text-2xl text-primary/70" />
          <input type="search" required placeholder="Search" v-model="search" />
        </label>
      </div>
      <div v-if="sortedArticles.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-4">
        <NuxtLink v-for="article in sortedArticles" :key="article.path" :to="`/resources/articles${article.path}`"
          class="card bg-base-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
          <figure class="h-48 overflow-hidden">
            <img :src="article.image ?? '/images/placeholder.webp'" :alt="`${article.title} image`"
              class="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
          </figure>
          <div class="card-body md:px-2">
            <h2 class="card-title text-lg text-primary line-clamp-2">{{ article.title }}</h2>
            <div class="flex sm:flex-col justify-between gap-2 md:gap-0.5">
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
            <div class="pb-2">
              <p class="text-sm text-base-content/70 mt-1 line-clamp-2">{{ article.description }}</p>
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

      <div class="mx-auto mt-16 w-max">
        <div class="join">
          <button class="join-item btn btn-md" :class="page <= 1 ? 'btn-disabled' : ''" @click="page++">
            <Icon name="lucide:chevrons-left" class="inline-block" />
          </button>
          <button class="join-item btn btn-md btn-disabled">{{ `Page ${page}` }}</button>
          <button class="join-item btn btn-md" :class="hasNext ? '' : 'btn-disabled'">
            <Icon name="lucide:chevrons-right" class="inline-block" @click="page--" />
          </button>
        </div>
      </div>
    </div>

    <!-- CTA SECTION -->
    <CtaSection />
  </div>
</template>
