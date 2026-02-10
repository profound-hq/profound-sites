<script setup lang="ts">
import { type IMenuObject } from "@pro/shared/types";

const menuIsActive = (path: string) => {
  const router = useRouter();
  const currentRoute = router.currentRoute.value.fullPath;
  if (path === "/" && currentRoute === "/") {
    return true;
  } else if (currentRoute !== "/" && path === "/") {
    return false;
  }

  return currentRoute.startsWith(path);
};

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
        label: "Asset Tracking",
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
        label: "Oil & Gas",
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
    path: "/store",
    label: "Store",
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
      {
        path: "#",
        label: "Trac45",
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
          <!-- TODO: Fix logo here -->
          <NuxtLink to="/" class="tracking-wide flex gap-1.5 items-center">
            <Logo />
            <span class="text-2xl font-extrabold">
              {{ "Profound" }}
            </span>
          </NuxtLink>

          <div class="hidden md:block">
            <ul class="menu menu-md menu-horizontal px-1 space-x-2">
              <template v-for="(menu, index) in menuLists" :key="index">
                <li v-if="!menu.children">
                  <NuxtLink
                    class="py-3 px-4 rounded-lg hover:bg-accent"
                    :class="
                      menuIsActive(menu.path)
                        ? 'menu-active bg-base-100 text-primary'
                        : ''
                    "
                    :to="menu.path"
                    >{{ menu.label }}</NuxtLink
                  >
                </li>
                <li v-else>
                  <details>
                    <summary
                      class="px-4 py-3 rounded-lg hover:bg-accent focus:text-white focus:transparent"
                    >
                      {{ menu.label }}
                    </summary>
                    <ul
                      class="bg-base-100 text-primary space-x-2 p-2 min-w-[180px]"
                    >
                      <li
                        v-for="childMenu in menu.children"
                        :class="menuIsActive(menu.path) ? 'menu-active' : ''"
                      >
                        <NuxtLink :to="childMenu.path">{{
                          childMenu.label
                        }}</NuxtLink>
                      </li>
                    </ul>
                  </details>
                </li>
              </template>
            </ul>
          </div>

          <div class="hidden md:flex items-center gap-4">
            <a href="tel:+2348034917363" class="text-xs">
              <div class="flex items-center gap-1">
                <Icon name="lucide:phone" />
                <span>{{ "+234-8034917363" }}</span>
              </div>
            </a>
            <NuxtLink
              to="#"
              class="btn btn-sm btn-outline btn-secondary hover:btn-accent text-white px-6 rounded-md"
              ><Icon name="lucide:calendar-clock" />
            </NuxtLink>
          </div>
          <div class="flex-none lg:hidden">
            <label
              for="mobile-drawer"
              aria-label="open sidebar"
              class="btn btn-square btn-ghost"
            >
              <Icon name="lucide:menu" class="text-xl" />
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
