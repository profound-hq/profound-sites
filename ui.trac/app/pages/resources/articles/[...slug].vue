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
                        <li>{{ articles.title }}</li>
                    </ul>
                </div>
                <!-- Header -->
                <article>
                    <h1 class="text-4xl font-bold mb-4">{{ articles.title }}</h1>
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
                    <ContentRenderer :value="articles" class="prose prose-sm max-w-none
              [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mt-8 [&_h2]:mb-4
              [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:mt-6 [&_h3]:mb-3
              [&_p]:leading-relaxed [&_p]:mb-4
              [&_ul]:list-disc [&_ul]:list-inside [&_ul]:mb-4
              [&_li]:mb-2
              [&_a]:link [&_a]:link-primary
              [&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:my-4
              [&_code]:bg-base-200 [&_code]:px-2 [&_code]:py-1 [&_code]:rounded [&_code]:text-sm
              [&_pre]:bg-base-200 [&_pre]:p-4 [&_pre]:rounded [&_pre]:overflow-x-auto [&_pre]:mb-4" />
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
