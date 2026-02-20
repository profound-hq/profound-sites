<script setup lang="ts">
import siteInfo from "~/site-info.json";

interface IFooterLink {
  path: string;
  label: string;
}

const quickLinks: IFooterLink[] = [
  { path: "/company/faqs", label: "FAQ's" },
  { path: "/company/about-us", label: "About Us" },
  { path: "/company/case-studies", label: "Case Studies" },
  { path: "/company/blog", label: "Blog" },
  { path: "/company/contact", label: "Contact" },
];

const serviceLinks: IFooterLink[] = [
  { path: "/services/cctv-solutions", label: "CCTV Systems" },
  { path: "/services/asset-tracking", label: "Asset Tracking" },
  { path: "/services/access-control", label: "Access Control" },
  { path: "/services/security-alarm", label: "Alarm Systems" },
  { path: "/services/home-automation", label: "Home Automation" },
  { path: "/services/pos-solutions", label: "POS Solutions" },
];

const email = ref("");
const handleSubscribe = () => {
  if (email.value) {
    console.log("Subscribing:", email.value);
    email.value = "";
  }
};
</script>

<template>
  <footer class="bg-[#0f3a66] text-white">
    <!-- MAIN CONTENT -->
    <div class="max-w-7xl mx-auto px-6 py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <!-- Company Column -->
        <div>
          <!-- <h3 class="text-2xl font-bold mb-6">{{ "Profound" }}</h3> -->
           <div class="mb-8">
            <Logo />
           </div>
          <div class="space-y-4 text-sm">
            <div class="flex items-center gap-3">
              <Icon name="lucide:mail" class="size-5" />
              <a
                :href="`mailto:${siteInfo.email}`"
                class="hover:text-secondary"
              >
                {{ siteInfo.email }}
              </a>
            </div>
            <div
              v-for="(phone, index) in siteInfo.phones"
              :key="index"
              class="flex items-center gap-3"
            >
              <Icon name="lucide:phone" class="w-5 h-5" />
              <a :href="`tel:${phone}`" class="hover:text-secondary">{{
                phone
              }}</a>
            </div>
            <div class="flex items-start gap-3">
              <Icon name="lucide:map-pin" class="text-xl mt-1" />
              <div class="leading-snug">
                <p class="text-xs">{{ siteInfo.address }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="text-xl font-semibold mb-6">{{ "Quick Links" }}</h3>
          <ul class="space-y-3 text-sm">
            <li v-for="link in quickLinks" :key="link.path">
              <NuxtLink
                class="hover:text-accent/80 transition-colors"
                :to="link.path"
              >
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Services -->
        <div>
          <h3 class="text-xl font-semibold mb-6">Our Services</h3>
          <ul class="space-y-3 text-sm">
            <li v-for="service in serviceLinks" :key="service.path">
              <NuxtLink
                class="hover:text-accent/80 transition-colors"
                :to="service.path"
              >
                {{ service.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Newsletter -->
        <div>
          <h3 class="text-xl font-semibold mb-6">Stay Updated</h3>
          <p class="text-sm leading-relaxed mb-4">
            Subscribe to our newsletter for security tips, updates, and
            exclusive offers.
          </p>

          <form class="space-y-3" @submit.prevent="handleSubscribe">
            <input
              v-model="email"
              placeholder="Your email address"
              class="input input-bordered w-full bg-white text-gray-800"
              required
            />
            <button
              class="btn btn-secondary hover:btn-accent text-white w-full border-none"
            >
              {{ "Subscribe" }}
            </button>
          </form>
        </div>
      </div>
    </div>

    <!-- BOTTOM STRIP -->
    <div class="py-3 border-t border-blue-800">
      <div
        class="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6"
      >
        <p class="text-sm">
          © {{ new Date().getFullYear() }} {{ "Profound Associate" }}. All
          rights reserved.
        </p>

        <!-- Social Icons -->
        <div class="flex items-center gap-4">
          <NuxtLink
            v-for="s in Object.values(siteInfo.socials)"
            :key="s.label"
            :href="s.url"
            target="_blank"
            :aria-label="s.label"
            class="size-10 rounded-full bg-white text-primary hover:bg-accent flex items-center justify-center transition-colors"
          >
            <Icon :name="s.icon" class="text-lg" />
          </NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>
