<script setup lang="ts">
const route = useRoute()
const { data: articles } = await useAsyncData(route.path, () => {
    return queryCollection('content').path(route.path.replace('/resources/articles', '')).first()
});

useSeoMeta({
    title: articles.value?.title,
    description: articles.value?.description
});
</script>

<template>
    <ContentRenderer v-if="articles" :value="articles" />
    <div v-else>Article Does Not Exist</div>
</template>
