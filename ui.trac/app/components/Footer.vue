<script setup lang="ts">
import type { IMenuObject } from "@pro/shared/types";
import siteInfo from "~/site-info.json";

const serviceLinks: IMenuObject[] = [
  {
    path: "/solutions/asset-tracking",
    label: "Asset Tracking",
  },
  {
    path: "/solutions/fleet-management",
    label: "Fleet Management",
  },
  {
    path: "/solutions/fuel-monitoring",
    label: "Fuel Monitoring",
  },
  {
    path: "/solutions/speed-limiters",
    label: "Speed Limiters",
  },
  {
    path: "/solutions/video-telematics",
    label: "Video Telematics",
  },
  {
    path: "/solutions/vehicle-recovery",
    label: "Vehicle Recovery",
  },
];

const supportLinks = [
  {
    path: "/company/about-us",
    label: "About Us",
  },
  {
    path: "#",
    label: "Blog",
  },
  {
    path: "#",
    label: "Case Studies",
  },
  {
    path: "#",
    label: "Support",
  },
  {
    path: "#",
    label: "FAQ's",
  },
  {
    path: "#",
    label: "Careers",
  },
];
</script>

<template>
  <footer class="bg-neutral text-neutral-content px-8 py-8">
    <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
      <!-- Brand + Description -->
      <div>
        <div class="flex items-center gap-2 mb-4">
          <Logo />
        </div>
        <p class="text-sm leading-relaxed mb-6">
          Leading the future of fleet management with innovative tracking
          solutions and cutting-edge technology.
        </p>

        <ul class="space-y-2 text-sm">
          <li class="flex items-center gap-1" v-for="(phone, index) in siteInfo.phones" :key="index">
            <a :href="`tel:${phone}`">
              <Icon name="lucide:phone" class="text-md" /> {{ phone }}
            </a>
          </li>
          <li class="flex items-center gap-2">
            <Icon name="lucide:mail" class="text-md" />
            {{ siteInfo.email }}
          </li>
          <li class="flex items-center gap-2 text-xs">
            <Icon name="lucide:map-pinned" class="text-lg" />
            {{ siteInfo.address }}
          </li>
        </ul>
      </div>

      <!-- Solutions -->
      <div>
        <h3 class="font-semibold text-lg mb-4">{{ "Solutions" }}</h3>
        <ul class="space-y-2 text-sm">
          <li v-for="(link, index) in serviceLinks" :key="index">
            <NuxtLink class="hover:text-accent" :to="link.path">{{
              link.label
            }}</NuxtLink>
          </li>
        </ul>
      </div>

      <!-- Company -->
      <div>
        <h3 class="font-semibold text-lg mb-4">{{ "Company" }}</h3>
        <ul class="space-y-2 text-sm">
          <li v-for="(link, index) in supportLinks" :key="index">
            <NuxtLink class="hover:text-accent" :to="link.path">{{
              link.label
            }}</NuxtLink>
          </li>
        </ul>
      </div>

      <!-- Newsletter -->
      <div>
        <!-- Social Icons -->
        <div class="flex gap-4 mb-8">
          <NuxtLink v-for="socialLink in Object.values(siteInfo.socials)" :to="socialLink.url"
            class="btn btn-ghost rounded-full px-3" :aria-label="socialLink.icon">
            <Icon :name="socialLink.icon" class="text-xl cursor-pointer" />
          </NuxtLink>
        </div>

        <h3 class="font-semibold text-lg mb-4">Stay Updated</h3>
        <p class="text-sm mb-4">
          {{
            " Subscribe to our newsletter for the latest updates and insights."
          }}
        </p>

        <div class="flex gap-2 text-black">
          <input type="text black" placeholder="Your email" class="input input-bordered w-full" />
          <button class="btn btn-primary">{{ "Subscribe" }}</button>
        </div>
      </div>
    </div>

    <div
      class="border-t border-neutral-content/20 mt-10 pt-8 pb-4 text-sm flex flex-col md:flex-row justify-between text-xs">
      <p>
        <span>
          {{ 'Powered by ' }}
        </span>
        <a target="_blank" :href="siteInfo.companyUrl" class="text-secondary nounderline">{{ siteInfo.company }}</a>
      </p>
      <div class="flex gap-6 mt-4 md:mt-0">
        <NuxtLink class="hover:text-accent" to="/privacy-policy">{{
          "Privacy Policy"
        }}</NuxtLink>
        <NuxtLink class="hover:text-accent" to="/cookie-policy">{{
          "Terms of Service"
        }}</NuxtLink>
        <NuxtLink class="hover:text-accent" to="/tos">{{
          "Cookie Policy"
        }}</NuxtLink>
      </div>
    </div>
    <div class="border-t border-neutral-content/20 flex justify-center">
      <div class="flex gap-1 mt-4 text-xs">
        <span>Designed By</span>
        <NuxtLink class="hover:text-accent text-secondary" to="https://www.drolx.com">{{
          "drolx Lab"
        }}</NuxtLink>
      </div>
    </div>
  </footer>
</template>
