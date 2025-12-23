<script setup lang="ts">
import { type IMenuObject } from "@pro/shared/types";

const menuLists: IMenuObject[] = [
  {
    path: "/",
    label: "Home",
  },
  {
    path: "#",
    label: "Solutions",
    children: [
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
    ],
  },
  {
    path: "#",
    label: "Company",
    children: [
      {
        path: "/company/about-us",
        label: "About Us",
      },
      {
        path: "/company/contact",
        label: "Contact",
      },
      {
        path: "#",
        label: "Case Studies",
      },
    ],
  },
  {
    path: "#",
    label: "Resources",
    children: [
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
        label: "Blog",
      },
    ],
  },
];
</script>

<template>
  <nav class="navbar bg-base-100 shadow-sm sticky top-0 z-50">
    <div
      class="max-w-7xl mx-auto w-full px-4 flex justify-between items-center"
    >
      <!-- LOGO -->
      <Logo />
      <!-- NAV LINKS (Dropdowns) -->
      <div class="hidden md:flex items-center gap-1">
        <template v-for="(menu, index) in menuLists" :key="index">
          <NuxtLink v-if="!menu.children" :to="menu.path">
            <div class="dropdown dropdown-hover">
              <label
                tabindex="0"
                class="flex items-center gap-1 cursor-pointer"
              >
                <span class="btn btn-ghost">
                  {{ menu.label }}
                </span>
              </label>
            </div>
          </NuxtLink>

          <div v-else class="dropdown dropdown-hover">
            <NuxtLink :to="menu.path">
              <label tabindex="0" class="gap-1 cursor-pointer">
                <div class="btn btn-ghost flex flex-row items-center">
                  <span>{{ menu.label }}</span>
                  <Icon name="lucide:chevron-down" />
                </div>
              </label>
            </NuxtLink>
            <ul
              v-if="menu.children && menu.children.length > 0"
              tabindex="0"
              class="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-56"
            >
              <li v-for="childMenu in menu.children">
                <NuxtLink :to="childMenu.path">{{ childMenu.label }}</NuxtLink>
              </li>
            </ul>
          </div>
        </template>
      </div>

      <!-- CTA BUTTON -->
      <button class="btn btn-primary text-white rounded-xl px-6">Login</button>
    </div>
  </nav>
</template>
