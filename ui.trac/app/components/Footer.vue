<template>
  <footer class="bg-neutral text-neutral-content px-8 py-16">
    <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
      <!-- Brand + Description -->
      <div>
        <div class="flex items-center gap-2 mb-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 240 50"
            width="240"
            height="50"
          >
            <!-- Rounded square icon background -->
            <rect x="3" y="3" width="44" height="44" rx="11" fill="#1e4b7b" />

            <!-- White circular arrow -->
            <g transform="translate(25, 25)">
              <!-- Main circle part of arrow -->
              <path
                d="M 0,-11 A 11,11 0 1,1 0,11"
                fill="none"
                stroke="white"
                stroke-width="3.2"
                stroke-linecap="round"
              />

              <!-- Arrow head -->
              <path
                d="M -5,-11 L 0,-11 L 0,-6"
                fill="none"
                stroke="white"
                stroke-width="3.2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </g>

            <!-- Red dot -->
            <circle cx="41" cy="13" r="5" fill="#d63447" />

            <!-- Text "Track" in dark blue -->
            <text
              x="50"
              y="33"
              font-family="Arial, sans-serif"
              font-size="24"
              font-weight="400"
              letter-spacing="-1"
              fill="#2c5f8d"
            >
              Trac
            </text>

            <text
              x="95"
              y="33"
              font-family="Arial, sans-serif"
              font-size="24"
              font-weight="400"
              fill="#d63447"
            >
              45
            </text>
          </svg>
        </div>

        <p class="text-sm leading-relaxed mb-6">
          Leading the future of fleet management with innovative tracking
          solutions and cutting-edge technology.
        </p>

        <ul class="space-y-3 text-sm">
          <li class="flex items-center gap-2">
            <Icon name="mdi:phone" class="w-4 h-4" />
            {{ "+234 803 491 7363" }}
          </li>
          <li class="flex items-center gap-2">
            <Icon name="mdi:email" class="w-4 h-4" />
            {{ "hello@trac45.com" }}
          </li>
          <li class="flex items-center gap-2">
            <Icon name="mdi:map-marker" class="w-4 h-4" />
            {{ "Oshodi, Lagos, Nigeria" }}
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
          <Icon name="mdi:facebook" class="text-xl cursor-pointer" />
          <Icon name="mdi:twitter" class="text-xl cursor-pointer" />
          <Icon name="mdi:instagram" class="text-xl cursor-pointer" />
          <Icon name="mdi:linkedin" class="text-xl cursor-pointer" />
        </div>
      </div>
    </div>

    <div
      class="border-t border-neutral-content/20 mt-10 pt-6 text-sm flex flex-col md:flex-row justify-between"
    >
      <p>©{{ new Date().getFullYear() }} Trac45. All rights reserved.</p>
      <div class="flex gap-6 mt-4 md:mt-0">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
        <a href="#">Cookie Policy</a>
      </div>
    </div>
  </footer>
</template>
