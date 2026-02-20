<script setup lang="ts">
definePageMeta({
  title: "Articles",
});
const { data: posts } = await useAsyncData('articles', () => queryCollection('content').all())
</script>

<template>
  <div class="flex flex-col gap-8">
    <h1>Articles</h1>
    
    <ul class="text-secondary flex flex-col gap-2">
      <li v-for="post in posts" :key="post.id">
        <NuxtLink :to="`/resources/articles${post.path}`">{{ post.title }}</NuxtLink>
      </li>
    </ul>
  </div>
</template>