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
  <div class="drawer sticky top-0 z-99">
    <input id="mobile-drawer" type="checkbox" class="drawer-toggle" />
    <div class="drawer-content flex flex-col">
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
                    <NuxtLink :to="childMenu.path">{{
                      childMenu.label
                    }}</NuxtLink>
                  </li>
                </ul>
              </div>
            </template>
          </div>

          <!-- CTA BUTTON -->
          <button
            class="hidden md:block btn btn-primary text-white rounded-xl px-6"
          >
            {{ "Login" }}
          </button>
          <div class="flex-none lg:hidden">
            <label
              for="mobile-drawer"
              aria-label="open sidebar"
              class="btn btn-square btn-ghost"
            >
              <Icon name="lucide:menu" class="text-2xl" />
            </label>
          </div>
        </div>
      </nav>
    </div>
    <div class="drawer-side z-90">
      <label
        for="mobile-drawer"
        aria-label="close sidebar"
        class="drawer-overlay"
      ></label>
      <ul class="menu bg-base-200 rounded-box min-h-full w-64">
        <li>
          <div class="mb-8 flex justify-center items-center p-8 w-full">
            <NuxtLink
              to="#"
              class="btn btn-primary hover:btn-accent w-full text-white rounded-md"
            >
              {{ "Login" }}
            </NuxtLink>
          </div>
        </li>
        <template v-for="(menu, index) in menuLists" :key="index">
          <li v-if="!menu.children">
            <NuxtLink :to="menu.path">{{ menu.label }}</NuxtLink>
          </li>
          <li v-else>
            <span class="menu-dropdown-toggle menu-dropdown-show">{{
              menu.label
            }}</span>
            <ul class="menu-dropdown menu-dropdown-show">
              <li
                v-if="menu.children && menu.children.length > 0"
                v-for="(childMenu, childIndex) in menu.children"
                :key="childIndex"
              >
                <NuxtLink :to="childMenu.path">{{ childMenu.label }}</NuxtLink>
              </li>
            </ul>
          </li>
        </template>
      </ul>
    </div>
  </div>
</template>
