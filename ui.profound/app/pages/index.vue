<script setup lang="ts">
definePageMeta({
  title: "Home",
});

type ArticleItem = {
  title: string;
  description: string;
  tags: string[];
  readLength: number;
  path: string;
};

const whyChoices = [
  {
    icon: "lucide:lock-keyhole",
    title: "Advanced Technology",
    description:
      "State-of-the-art security systems powered by cutting-edge AI and machine learning technology",
  },
  {
    icon: "lucide:clock-check",
    title: "Rapid Response",
    description:
      "24/7 monitoring and instant alert systems ensure immediate response to any security event",
  },
  {
    icon: "lucide:headset",
    title: "Expert Assistance",
    description:
      "Our certified security professionals are always ready to help with installation and support",
  },
];

const metricCounts = [
  {
    icon: "lucide:circle-check",
    count: 231,
    label: "Projects Completed",
  },
  {
    icon: "lucide:users",
    count: 350,
    label: "Happy Clients",
  },
  {
    icon: "lucide:server-cog",
    count: 2350,
    label: "Devices Installed",
  },
  {
    icon: "lucide:clock-fading",
    count: 238,
    label: "Years of Service",
  },
];

const serviceHighlights = [
  {
    title: "CCTV Systems",
    content:
      "High-definition surveillance cameras with remote monitoring and intelligent motion detection",
    path: "#",
    color: "primary/90",
    icon: "lucide:cctv",
  },
  {
    title: "Access Control",
    content:
      "Advanced biometric and card-based systems for secure entry management and tracking",
    path: "#",
    color: "secondary",
    icon: "lucide:door-closed-locked",
  },
  {
    title: "Alarm Systems",
    content:
      "Comprehensive intrusion detection with instant alerts and professional monitoring services",
    path: "#",
    color: "primary/90",
    icon: "lucide:bell-electric",
  },
  {
    title: "Asset Tracking",
    content:
      "Premium asset/vehicle tracking solution for both individual and companies",
    path: "#",
    color: "secondary",
    icon: "lucide:car-front",
  },
  // {
  //   title: "Hotel Automation",
  //   content:
  //     "Smart building solutions for enhanced guest experience and operational efficiency",
  //   path: "#",
  //   color: "secondary",
  //   icon: "lucide:home",
  // },
];

const recentArticles: ArticleItem[] = [
  {
    title: "Future of fleet tracking systems",
    description:
      "Emerging technologies transforming how businesses monitor and manage vehicle networks",
    tags: ["Technology"],
    readLength: 5,
    path: "#",
  },
  {
    title: "Optimizing fuel efficiency with smart tracking",
    description:
      "Practical strategies for reducing operational costs through advanced monitoring",
    tags: ["Operations", "Fleet Management"],
    readLength: 4,
    path: "#",
  },
  {
    title: "AI and the next generation of fleet management",
    description:
      "How artificial intelligence is reshaping transportation and logistics workflows.",
    tags: ["Technology"],
    readLength: 7,
    path: "#",
  },
];
</script>

<template>
  <!-- HERO SECTION -->
  <section class="relative bg-[#1a365d] text-white pt-32 pb-32 overflow-hidden">
    <!-- Background Icons + Grid -->
    <div class="absolute inset-0 opacity-10 pointer-events-none">
      <!-- Grid Pattern -->
      <div
        class="absolute inset-0"
        style="
          background-image:
            linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(
              90deg,
              rgba(255, 255, 255, 0.03) 1px,
              transparent 1px
            );
          background-size: 60px 60px;
        "
      ></div>

      <!-- Shield Left -->
      <svg
        class="absolute top-28 left-20 size-[12rem]"
        viewBox="0 0 200 220"
        fill="none"
      >
        <path
          d="M100 10 L170 40 L170 100 Q170 160 100 210 Q30 160 30 100 L30 40 Z"
          stroke="currentColor"
          stroke-width="2"
          fill="none"
        />
      </svg>

      <!-- Shield Right -->
      <svg
        class="absolute bottom-24 right-28 size-[18rem]"
        viewBox="0 0 200 220"
        fill="none"
      >
        <path
          d="M100 10 L170 40 L170 100 Q170 160 100 210 Q30 160 30 100 L30 40 Z"
          stroke="currentColor"
          stroke-width="2"
          fill="none"
        />
      </svg>

      <!-- Lock Background Icon -->
      <svg
        class="absolute top-32 right-64 size-[12rem]"
        viewBox="0 0 100 100"
        fill="none"
      >
        <rect
          x="25"
          y="45"
          width="50"
          height="40"
          rx="6"
          stroke="currentColor"
          stroke-width="2"
        />
        <path
          d="M35 45 V35 Q35 20 50 20 Q65 20 65 35 V45"
          stroke="currentColor"
          stroke-width="2"
          fill="none"
        />
      </svg>
    </div>

    <!-- CONTENT -->
    <div class="max-w-7xl mx-auto relative z-10">
      <div class="text-center max-w-4xl px-4 sm:px-2 mx-auto">
        <h1
          class="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight"
        >
          {{ "Your Security Is Our Priority" }}
        </h1>
        <p class="text-lg md:text-xl opacity-95 mb-12 leading-relaxed">
          {{
            "Cutting-edge technology meets expert service to protect what matters most. Experience peace of mind with our comprehensive security solutions"
          }}
        </p>

        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            class="btn btn-lg btn-secondary hover:btn-accent text-white border-none rounded-lg px-10 text-lg"
            href="/schedule-call"
          >
            {{ "Schedule Call" }}
          </a>
          <a
            class="btn btn-lg btn-white text-primary hover:btn-accent border-none rounded-lg px-10 text-lg"
            href="/get-quote"
          >
            {{ "Get Quote" }}
          </a>
        </div>
      </div>
    </div>

    <!-- Bottom Curve -->
    <div class="absolute bottom-0 left-0 w-full z-30">
      <svg
        viewBox="0 0 1440 320"
        class="w-full h-48 md:h-56"
        preserveAspectRatio="none"
      >
        <path
          fill="#ffffff"
          d="M0,224 C360,320 720,160 1080,224 C1260,256 1440,192 1440,192 L1440,320 L0,320 Z"
        ></path>
      </svg>
    </div>
  </section>

  <!-- WHY CHOOSE US -->
  <section class="bg-base-100 py-6 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-8">
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
          {{ "Why Choose Us" }}
        </h2>
        <p class="text-lg text-base-content/70 max-w-3xl mx-auto">
          {{
            "Discover the advantages that make us the trusted choice for comprehensive security solutions"
          }}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div
          class="card bg-base-100 border border-base-300 hover:border-primary transition-colors shadow-sm hover:shadow-lg"
          v-for="(whyChoice, index) in whyChoices"
          :key="index"
        >
          <div class="card-body">
            <div
              class="bg-accent/50 w-16 h-16 rounded-2xl flex items-center justify-center mb-3"
            >
              <Icon :name="whyChoice.icon" class="text-4xl text-primary/75" />
            </div>
            <h3 class="card-title text-xl mb-3">{{ whyChoice.title }}</h3>
            <p class="text-base-content/70">{{ whyChoice.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ========================= -->
  <!--   TESTIMONIALS & STATS    -->
  <!-- ========================= -->
  <section class="bg-base-200 py-20 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <!-- Testimonial -->
        <div class="card bg-base-100 shadow-xs hover:shadow-lg">
          <div class="card-body p-8">
            <Icon class="text-4xl text-secondary mb-4" name="lucide:quote" />
            <p class="text-lg text-base-content/80 mb-8 leading-relaxed">
              {{
                "Profound Secure has been instrumental in safeguarding our business. Their team's professionalism, expertise, and state-of-the-art technology have given us complete peace of mind. The 24/7 monitoring service is exceptional, and their response time is unmatched."
              }}
            </p>
            <div class="flex items-center gap-4">
              <div class="avatar avatar-placeholder">
                <div class="bg-primary text-white rounded-full w-16">
                  <span class="text-2xl font-bold">JD</span>
                </div>
              </div>
              <div>
                <h4 class="font-bold text-lg">John Davidson</h4>
                <p class="text-sm text-base-content/60">
                  {{ "CEO, TechCorp Industries" }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Statistics Grid -->
        <div class="grid grid-cols-2 gap-6">
          <div
            class="card bg-base-100 shadow-md hover:shadow-xl"
            v-for="(metricCount, index) in metricCounts"
            :key="index"
          >
            <div class="card-body items-center text-center p-8">
              <div class="avatar avatar-placeholder">
                <div class="bg-primary/90 text-white rounded-full w-16">
                  <span class="text-2xl font-bold">
                    <Icon class="text-3xl" :name="metricCount.icon" />
                  </span>
                </div>
              </div>
              <h3 class="text-4xl font-bold text-secondary mb-3">
                {{ `${metricCount.count}+` }}
              </h3>
              <p class="text-base-content/70">{{ metricCount.label }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ========================= -->
  <!-- OUR HIGHLIGHTED SERVICES  -->
  <!-- ========================= -->
  <section class="bg-base-100 py-20 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
          {{ "Our Highlighted Services" }}
        </h2>
        <p class="text-lg text-base-content/70 max-w-3xl mx-auto">
          {{
            "Comprehensive security solutions tailored to protect your property, assets, and peace of mind"
          }}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="(item, index) in serviceHighlights"
          :key="index"
          class="card bg-base-100 border border-base-300 hover:shadow-xl transition-all group"
        >
          <div class="card-body">
            <div
              class="w-16 h-16 rounded-2xl flex items-center justify-center mb-3 transition-colors"
              :class="`bg-${item.color} group-hover:bg-${item.color}`"
            >
              <Icon class="text-3xl text-white" :name="item.icon" />
            </div>
            <h3 class="card-title text-xl mb-3">{{ item.title }}</h3>
            <p class="text-base-content/70 mb-3">
              {{ item.content }}
            </p>
            <NuxtLink
              :to="item.path"
              class="link link-primary no-underline font-semibold inline-flex items-center gap-2 hover:gap-3 transition-all"
            >
              <span>{{ "Learn More" }}</span>
              <Icon class="text-2xl" name="lucide:arrow-right" />
            </NuxtLink>
          </div>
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
          {{ "Latest trends and event for security" }}
        </p>
      </div>

      <!-- Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div
          v-for="(item, index) in recentArticles"
          :key="index"
          class="card bg-base-200 shadow-md hover:shadow-xl transition"
        >
          <figure>
            <div
              class="h-56 w-full bg-neutral flex items-center justify-center text-neutral-content"
            >
              <span class="text-sm opacity-70">Image Placeholder</span>
            </div>
          </figure>
          <div class="card-body">
            <div class="flex items-center gap-3 text-xs mb-2">
              <span class="text-base-content/60">{{
                `${item.readLength} Mins`
              }}</span>
              <div v-if="item.tags.length > 0" class="flex flex-row gap-1.5">
                <span
                  v-for="(tag, tagIndex) in item.tags"
                  v-if="item.tags.length <= 2"
                  :key="tagIndex"
                  class="badge badge-outline rounded-sm"
                  >{{ tag }}</span
                >
              </div>
            </div>
            <h3 class="card-title text-lg">{{ item.title }}</h3>
            <p class="text-base-content/70">
              {{ item.description }}
            </p>
            <div class="card-actions mt-2">
              <NuxtLink :to="item.path">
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
        <button class="btn btn-outline rounded-lg px-10">View all</button>
      </div>
    </div>
  </section>

  <!-- ========================= -->
  <!--   CTA SECTION             -->
  <!-- ========================= -->
  <section class="relative bg-[#1e4976] text-white py-24 px-4 overflow-hidden">
    <!-- Background Decorative Elements -->
    <div class="absolute inset-0 opacity-10">
      <svg
        class="absolute bottom-10 left-10 w-80 h-80"
        viewBox="0 0 200 220"
        fill="none"
      >
        <path
          d="M100 10 L170 40 L170 100 Q170 160 100 210 Q30 160 30 100 L30 40 Z"
          stroke="currentColor"
          stroke-width="2"
          fill="none"
        />
      </svg>
      <svg
        class="absolute top-10 right-32 w-64 h-64"
        viewBox="0 0 100 100"
        fill="none"
      >
        <rect
          x="25"
          y="45"
          width="50"
          height="40"
          rx="5"
          stroke="currentColor"
          stroke-width="2"
        />
        <path
          d="M35 45 V35 Q35 20 50 20 Q65 20 65 35 V45"
          stroke="currentColor"
          stroke-width="2"
          fill="none"
        />
      </svg>
    </div>

    <div class="max-w-4xl mx-auto text-center relative z-10">
      <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
        {{ "Ready to Make Your Life Safe & Secure?" }}
      </h2>
      <p class="text-lg md:text-xl opacity-95 mb-10 max-w-3xl mx-auto">
        {{
          "Don't wait until it's too late. Get a comprehensive security assessment from our experts and discover how we can protect what matters most to you"
        }}
      </p>
      <button
        class="btn btn-secondary hover:btn-accent text-white border-none rounded-md px-12 text-lg"
      >
        {{ "Get Assessment" }}
      </button>
    </div>
  </section>
</template>

<style scoped>
/* Smooth transitions */
.link {
  transition: gap 0.3s ease;
}

.card {
  transition: all 0.3s ease;
}
</style>
