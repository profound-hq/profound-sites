<template>
  <nav class="navbar bg-[#1a365d] text-white px-6 py-3 shadow-md sticky top-0 z-50">
    <div class="max-w-7xl mx-auto w-full flex items-center justify-between">

      <!-- LOGO -->
      <NuxtLink to="/" class="text-2xl font-extrabold tracking-wide">
        PROFOUND
      </NuxtLink>

      <!-- DESKTOP MENU -->
      <div class="hidden md:flex items-center space-x-8">

        <NuxtLink to="/" class="hover:text-gray-300">HOME</NuxtLink>

        <!-- OUR SERVICES DROPDOWN -->
        <div class="dropdown dropdown-hover">
          <label tabindex="0" class="cursor-pointer flex items-center gap-1">
            OUR SERVICES
            <ChevronDown class="w-4 h-4" />
          </label>
          <ul tabindex="0" class="dropdown-content menu shadow bg-base-100 text-black rounded-box w-56">
            <li><NuxtLink to="/vehicle-tracking">Vehicle Tracking</NuxtLink></li>
            <li><NuxtLink to="/fleet-management">Fleet Management</NuxtLink></li>
            <li><NuxtLink to="/fuel-monitoring">Fuel Monitoring</NuxtLink></li>
            <li><NuxtLink to="/speed-limiters">Speed Limiters</NuxtLink></li>
            <li><NuxtLink to="/video-telematics">Video Telematics</NuxtLink></li>
            <li><NuxtLink to="/vehicle-recovery">Vehicle Recovery</NuxtLink></li>
          </ul>
        </div>

        <!-- INDUSTRIES -->
        <div class="dropdown dropdown-hover">
          <label tabindex="0" class="cursor-pointer flex items-center gap-1">
            INDUSTRIES
            <ChevronDown class="w-4 h-4" />
          </label>
          <ul tabindex="0" class="dropdown-content menu shadow bg-base-100 text-black rounded-box w-48">
            <li><NuxtLink to="/oil-gas">Oil & Gas</NuxtLink></li>
            <li><NuxtLink to="/transportation">Transportation</NuxtLink></li>
            <li><NuxtLink to="/logistics">Logistics</NuxtLink></li>
          </ul>
        </div>

        <NuxtLink to="/about" class="hover:text-gray-300">ABOUT US</NuxtLink>
        <NuxtLink to="/blog" class="hover:text-gray-300">BLOG</NuxtLink>
        <NuxtLink to="/contact" class="hover:text-gray-300">CONTACT & SUPPORT</NuxtLink>

        <!-- PHONE -->
        <div class="flex items-center gap-1">
          <Phone class="w-4 h-4" />
          <span>12345678</span>
        </div>

        <!-- CTA -->
        <NuxtLink to="/appointment" class="btn btn-error text-white px-6 rounded-md">
          APPOINTMENT
        </NuxtLink>

      </div>

      <!-- MOBILE MENU BUTTON -->
      <div class="md:hidden">
        <button @click="menuOpen = !menuOpen" class="btn btn-sm btn-ghost">
          <Menu v-if="!menuOpen" class="w-6 h-6" />
          <X v-else class="w-6 h-6" />
        </button>
      </div>

    </div>

    <!-- MOBILE DROPDOWN MENU -->
    <div v-if="menuOpen" class="md:hidden bg-[#1a365d] text-white p-4 space-y-4">

      <NuxtLink to="/" class="block">Home</NuxtLink>

      <details class="dropdown">
        <summary class="cursor-pointer">Our Services</summary>
        <ul class="pl-4 space-y-2">
          <li><NuxtLink to="/vehicle-tracking">Vehicle Tracking</NuxtLink></li>
          <li><NuxtLink to="/fleet-management">Fleet Management</NuxtLink></li>
          <li><NuxtLink to="/fuel-monitoring">Fuel Monitoring</NuxtLink></li>
          <li><NuxtLink to="/speed-limiters">Speed Limiters</NuxtLink></li>
          <li><NuxtLink to="/video-telematics">Video Telematics</NuxtLink></li>
          <li><NuxtLink to="/vehicle-recovery">Vehicle Recovery</NuxtLink></li>
        </ul>
      </details>

      <details class="dropdown">
        <summary class="cursor-pointer">Industries</summary>
        <ul class="pl-4 space-y-2">
          <li><NuxtLink to="/oil-gas">Oil & Gas</NuxtLink></li>
          <li><NuxtLink to="/transportation">Transportation</NuxtLink></li>
          <li><NuxtLink to="/logistics">Logistics</NuxtLink></li>
        </ul>
      </details>

      <NuxtLink to="/about" class="block">About Us</NuxtLink>
      <NuxtLink to="/blog" class="block">Blog</NuxtLink>
      <NuxtLink to="/contact" class="block">Contact & Support</NuxtLink>

      <NuxtLink to="/appointment" class="btn btn-error w-full text-white rounded-md">
        Appointment
      </NuxtLink>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { Phone, Menu, X, ChevronDown } from "lucide-vue-next"

const menuOpen = ref(false)
</script>
