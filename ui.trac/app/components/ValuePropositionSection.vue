<script setup lang="ts">
const valueIcons = [
  {
    label: "Bigger",
    icon: "lucide:trending-up",
  },
  {
    label: "Better",
    icon: "lucide:check-circle",
  },
  {
    label: "Faster",
    icon: "lucide:zap",
  },
  {
    label: "Stronger",
    icon: "lucide:shield-check",
  },
];

type ArticleItem = {
  title: string;
  description: string;
  tags: string[];
  readLength: number;
  path: string;
};

// const recentArticles: ArticleItem[] = [
//   {
//     title: "Future of fleet tracking systems",
//     description:
//       "Emerging technologies transforming how businesses monitor and manage vehicle networks",
//     tags: ["Technology"],
//     readLength: 5,
//     path: "#",
//   },
//   {
//     title: "Optimizing fuel efficiency with smart tracking",
//     description:
//       "Practical strategies for reducing operational costs through advanced monitoring",
//     tags: ["Operations", "Fleet Management"],
//     readLength: 4,
//     path: "#",
//   },
//   {
//     title: "AI and the next generation of fleet management",
//     description:
//       "How artificial intelligence is reshaping transportation and logistics workflows.",
//     tags: ["Technology"],
//     readLength: 7,
//     path: "#",
//   },
// ];

const { data: recentArticles } = await useAsyncData('featured.articles', () => {
  return queryCollection('content')
  .where('featured', '=', true)
  .limit(3)
  .all()
});

</script>

<template>
  <!-- VALUE PROPOSITION SECTION -->
  <section class="bg-base-200 py-20">
    <div class="max-w-7xl mx-auto w-full px-4">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 class="text-3xl lg:text-4xl font-bold text-primary/85 mb-6">
          {{ "We're Always Ready to For Your" }}
          <br class="hidden md:block" />
          {{ "Installation & Projects" }}
        </h2>
        <p class="text-lg text-base-content/70 max-w-3xl mx-auto">
          {{
            "With over a decade of experience in fleet technology, we empower businesses to achieve unprecedented levels of operational excellence and efficiency."
          }}
        </p>
      </div>

      <!-- Four Icons -->
      <div class="flex flex-wrap justify-center items-center gap-16 mb-16">
        <div
          class="text-center"
          v-for="valueItem in valueIcons"
          :key="valueItem.label"
        >
          <div
            class="bg-base-100 shadow-lg hover:shadow-xl rounded-full size-24 flex items-center justify-center mx-auto mb-4"
          >
            <Icon :name="valueItem.icon" class="text-primary text-5xl" />
          </div>
          <p class="font-bold text-base-content hover:text-primary">
            {{ valueItem.label }}
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- INSIGHTS SECTION -->
  <section class="bg-base-100 py-20">
    <div class="max-w-7xl mx-auto w-full px-4">
      <!-- Section Header -->
      <div class="text-center mb-14">
        <p class="text-sm font-semibold text-base-content/60">Insights</p>
        <h2 class="text-4xl font-bold mt-2">{{ "What's Happening" }}</h2>
        <p class="text-base-content/70 mt-4">
          {{ "Latest trends and strategies for modern fleet management" }}
        </p>
      </div>

      <!-- Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div
          v-for="(item, index) in recentArticles"
          :key="index"
          class="card bg-base-200 shadow-md hover:shadow-xl transition"
        >
          <figure class="h-56 overflow-hidden container mx-auto relative">
            <img class="w-full h-56 object-cover" :src="item.image" />
            <figcaption class="bg-neutral w-full size-full absolute top-0 left-0 p-4 opacity-65 hover:opacity-45 flex items-center justify-center text-neutral-content">
              <Icon name="lucide:newspaper" class="text-4xl" />
            </figcaption>
          </figure>
          <div class="card-body">
            <div class="flex items-center gap-3 text-xs mb-2">
              <span class="text-base-content/60">{{
                `${item?.readLength ?? 1} Mins`
              }}</span>
              <div v-if="item.tags.length > 0" class="flex flex-row gap-1.5">
                <span
                  v-for="(tag, tagIndex) in item.tags"
                  v-if="item.tags.length <= 2"
                  :key="tagIndex"
                  class="badge badge-outline rounded-sm text-capitalize"
                  >{{ tag }}</span
                >
              </div>
            </div>
            <h3 class="card-title text-lg line-clamp-2">{{ item.title }}</h3>
            <p class="text-base-content/70 line-clamp-3">
              {{ item.description }}
            </p>
            <div class="card-actions mt-2">
              <NuxtLink :to="`/resources/articles${item.path}`">
                <button class="btn btn-link no-underline p-0 gap-2">
                  {{ "Read More" }}
                  <Icon
                    name="lucide:chevron-right"
                    class="text-primary text-lg"
                  />
                </button>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>

      <!-- VIEW ALL BUTTON -->
      <div class="mt-12 text-center">
        <a href="/resources/articles" class="btn btn-outline rounded-lg px-10">View all</a>
      </div>
    </div>
  </section>

  <!-- CTA SECTION -->
  <section class="bg-primary pt-8 pb-24">
    <div class="max-w-4xl mx-auto w-full px-4 text-center">
      <p
        class="uppercase text-sm text-white font-semibold tracking-wide opacity-80"
      >
        {{ "Ready to get on board?" }}
      </p>
      <h2 class="text-primary-content text-3xl md:text-4xl font-bold mt-4 leading-tight">
        {{ "Ready to revolutionalize your" }}
        <br class="hidden md:block" />
        {{ "fleet management?" }}
      </h2>

      <p class="opacity-90 mt-5 max-w-2xl mx-auto text-white">
        {{
          "Join thousands of businesses that trust Trac45 to power their fleet operations. Get started today and experience the difference."
        }}
      </p>

      <!-- Buttons -->
      <div class="mt-10 flex flex-wrap justify-center gap-4">
        <NuxtLink to="/company/contact" class="btn btn-accent rounded-lg px-8">
          {{ "Contact Us" }}
        </NuxtLink>
        <NuxtLink
          to="/rent-tracking-device"
          class="btn btn-outline btn-white text-white rounded-lg px-8"
        >
          {{ "Rent a Tracker" }}
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
