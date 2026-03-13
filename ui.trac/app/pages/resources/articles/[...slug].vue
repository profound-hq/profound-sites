<script setup lang="ts">
import { formatDateString } from '@pro/shared/app/utils/time-utils'

const route = useRoute()
const { data: articles } = await useAsyncData(route.path, () => {
    return queryCollection('content').path(route.path.replace('/resources/articles', '')).first()
})

useSeoMeta({
    title: articles.value?.title + ' | Fleet Management',
    description: articles.value?.description,
    ogImage: articles.value?.image
})
</script>

<template>
    <div class="bg-base-100">
        <div v-if="articles" class="article-content">
            <!-- Hero Image -->
            <figure class="h-80 w-full overflow-hidden">
                <img :src="articles.image ?? '/images/placeholder.webp'" :alt="articles.title" class="w-full h-full object-cover" />
            </figure>

            <!-- Article Content -->
            <div class="container mx-auto px-4 py-12 lg:max-w-5xl">
                <!-- Breadcrumb -->
                <div class="breadcrumbs text-sm mb-8">
                    <ul>
                        <li>
                            <NuxtLink to="/resources/articles">Articles</NuxtLink>
                        </li>
                        <li>{{ 'This Article' }}</li>
                    </ul>
                </div>
                <!-- Header -->
                <article>
                    <h1 class="text-4xl leading-normal font-bold mb-5 lg:max-w-3xl line-clamp-2">{{ articles.title }}</h1>
                    <div
                        class="flex flex-wrap items-center gap-4 text-sm text-base-content/70 mb-8 pb-8 border-b border-base-300">
                        <span>📅 {{ formatDateString(articles.publishedAt) }}</span>
                        <div class="flex gap-2">
                            <div v-for="tag in articles.tags" :key="tag" class="badge badge-outline">
                                {{ tag }}
                            </div>
                        </div>
                    </div>
                    <!-- Content Renderer -->
                    <ContentRenderer :value="articles" class="max-w-none prose prose-neutral prose-em:text-accent prose-headings:no-underline prose-a:text-primary/80 prose-a:no-underline prose-li:my-1" />
                </article>
            </div>
        </div>

        <!-- 404 State -->
        <div v-else class="container mx-auto px-4 py-4 text-center">
            <div class="text-6xl mb-4">🚗</div>
            <h1 class="text-3xl font-bold mb-4">Article Not Found</h1>
            <p class="text-base-content/70 mb-8">The article you're looking for doesn't exist or has been moved.</p>
            <NuxtLink to="/resources/articles" class="btn btn-ghost btn-primary">
                View All Articles
            </NuxtLink>
        </div>
        <!-- CTA SECTION -->
        <CtaSection />
    </div>
</template>
