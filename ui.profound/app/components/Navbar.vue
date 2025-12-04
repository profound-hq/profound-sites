<script setup lang="ts">
const menuOpen = ref(false);

import { type IMenuObject } from "@pro/shared/types";

const menuLists: IMenuObject[] = [
  {
    path: "/",
    label: "Home",
  },
  {
    path: "#",
    label: "Our Services",
    children: [
      {
        path: "#",
        label: "CCTV Solutions",
      },
      {
        path: "#",
        label: "Access Control",
      },
      {
        path: "#",
        label: "Security Alarm",
      },
      {
        path: "#",
        label: "Home Automation",
      },
      {
        path: "#",
        label: "POS Solutions",
      },
    ],
  },
  {
    path: "#",
    label: "Industries",
    children: [
      {
        path: "#",
        label: "Oil & Gass",
      },
      {
        path: "#",
        label: "Transportation",
      },
      {
        path: "#",
        label: "Logistics",
      },
      {
        path: "#",
        label: "Shipping",
      },
    ],
  },
  {
    path: "#",
    label: "Company",
    children: [
      {
        path: "#",
        label: "About Us",
      },
      {
        path: "#",
        label: "Contact",
      },
      {
        path: "#",
        label: "Case Studies",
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
      <nav class="navbar bg-[#1a365d] text-white px-6 py-3 shadow-md">
        <div class="mx-auto w-full flex items-center justify-between">
          <!-- LOGO -->
          <NuxtLink to="/" class="tracking-wide flex gap-1.5 items-center">
            <Logo />
            <span class="text-2xl font-extrabold">
              {{ "Profound" }}
            </span>
          </NuxtLink>

          <div class="hidden lg:flex items-center space-x-2">
            <template v-for="(menu, index) in menuLists" :key="index">
              <NuxtLink v-if="!menu.children" :to="menu.path">
                <div class="dropdown dropdown-hover">
                  <label
                    tabindex="0"
                    class="flex items-center gap-1 cursor-pointer"
                  >
                    <span class="btn">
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
                  class="dropdown-content menu p-2 shadow bg-base-100 text-primary rounded-box min-w-56"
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

          <div class="hidden md:flex items-center gap-4">
            <a href="tel:+2348034917363">
              <div class="flex items-center gap-1 text-sm">
                <Icon name="lucide:phone" />
                <span>{{ "+234-8034917363" }}</span>
              </div>
            </a>
            <NuxtLink
              to="#"
              class="btn btn-outline btn-secondary hover:btn-accent text-white px-6 rounded-md"
            >
              {{ "Appointment" }}
            </NuxtLink>
          </div>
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
              class="btn btn-secondary hover:btn-accent w-full text-white rounded-md"
            >
              {{ "Appointment" }}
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
