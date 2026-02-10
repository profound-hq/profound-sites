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
        label: "Articles",
      },
    ],
  },
];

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

          <div class="hidden md:block">
            <ul class="menu menu-md menu-horizontal px-1 space-x-2">
              <template v-for="(menu, index) in menuLists" :key="index">
                <li v-if="!menu.children">
                  <NuxtLink
                    class="py-3 px-4 rounded-lg hover:bg-accent"
                    :class="
                      menuIsActive(menu.path)
                        ? 'menu-active bg-base-100 text-secondary'
                        : 'text-primary'
                    "
                    :to="menu.path"
                    >{{ menu.label }}</NuxtLink
                  >
                </li>
                <li v-else>
                  <details>
                    <summary
                      class="px-4 py-3 rounded-lg hover:bg-accent focus:text-primary"
                      :class="
                        menuIsActive(menu.path)
                          ? 'menu-active bg-base-100 text-secondary'
                          : 'text-primary'
                      "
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
