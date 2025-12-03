<template>
  <footer class="bg-neutral text-neutral-content px-8 py-16">
    <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
      
      <!-- Brand + Description -->
      <div>
        <div class="flex items-center gap-2 mb-4">
          <span class="text-xl font-semibold">Trac45</span>
        </div>

        <p class="text-sm leading-relaxed mb-6">
          Leading the future of fleet management with innovative tracking
          solutions and cutting-edge technology.
        </p>

        <ul class="space-y-3 text-sm">
          <li class="flex items-center gap-2">
            <Icon name="mdi:phone" class="w-4 h-4" />
            1-800-TRAC45
          </li>
          <li class="flex items-center gap-2">
            <Icon name="mdi:email" class="w-4 h-4" />
            contact@trac45.com
          </li>
          <li class="flex items-center gap-2">
            <Icon name="mdi:map-marker" class="w-4 h-4" />
            123 Fleet Street, Tech City
          </li>
        </ul>
      </div>

      <!-- Solutions -->
      <div>
        <h3 class="font-semibold text-lg mb-4">Solutions</h3>
        <ul class="space-y-2 text-sm">
          <li>Vehicle Tracking</li>
          <li>Fleet Management</li>
          <li>Fuel Monitoring</li>
          <li>Speed Limiters</li>
          <li>Video Telematics</li>
          <li>Vehicle Recovery</li>
        </ul>
      </div>

      <!-- Company -->
      <div>
        <h3 class="font-semibold text-lg mb-4">Company</h3>
        <ul class="space-y-2 text-sm">
          <li>About Us</li>
          <li>Blog</li>
          <li>Careers</li>
          <li>Partners</li>
          <li>Contact</li>
        </ul>
      </div>

      <!-- Newsletter -->
      <div>
        <h3 class="font-semibold text-lg mb-4">Stay Updated</h3>
        <p class="text-sm mb-4">
          Subscribe to our newsletter for the latest updates and insights.
        </p>

        <div class="flex gap-2 mb-6 text-black">
          <input
            type="text black"
            placeholder="Your email"
            class="input input-bordered w-full"
          />
          <button class="btn btn-primary">Subscribe</button>
        </div>

        <!-- Social Icons -->
        <div class="flex gap-4">
          <Icon name="mdi:facebook" class="w-10 h-10 cursor-pointer" />
          <Icon name="mdi:twitter" class="w-10 h-10 cursor-pointer" />
          <Icon name="mdi:instagram" class="w-10 h-10 cursor-pointer" />
          <Icon name="mdi:linkedin" class="w-10 h-10 cursor-pointer" />
        </div>
      </div>
    </div>

    <div class="border-t border-neutral-content/20 mt-10 pt-6 text-sm flex flex-col md:flex-row justify-between">
      <p>© 2025 Trac45. All rights reserved.</p>
      <div class="flex gap-6 mt-4 md:mt-0">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
        <a href="#">Cookie Policy</a>
      </div>
    </div>
  </footer>
</template>
