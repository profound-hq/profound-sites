<template>
  <div class="min-h-screen bg-base-100">

    <!-- MAIN WRAPPER -->
    <div class="w-full">

      <!-- NAVBAR -->
      <div class="bg-base-100 border-b border-base-300">
        <div class="navbar max-w-7xl mx-auto w-full px-4 flex justify-between">
          
          <!-- LEFT: LOGO -->
          <div class="flex items-center gap-2">
            <span class="text-xl font-bold">Track45</span>
          </div>

          <!-- CENTER NAV -->
          <ul class="hidden lg:flex menu menu-horizontal px-1 gap-6 text-sm">
            <li>
              <details>
                <summary>Our Solutions</summary>
                <ul class="p-2 bg-base-100 w-56">
                  <li><a>Fleet Management</a></li>
                  <li><a>GPS Tracking</a></li>
                  <li><a>Fuel Monitoring</a></li>
                </ul>
              </details>
            </li>

            <li>
              <details>
                <summary>Resources</summary>
                <ul class="p-2 bg-base-100 w-56">
                  <li><a>Documentation</a></li>
                  <li><a>Blog</a></li>
                  <li><a>Support</a></li>
                </ul>
              </details>
            </li>

            <li>
              <details>
                <summary>Company</summary>
                <ul class="p-2 bg-base-100 w-56">
                  <li><a>About Us</a></li>
                  <li><a>Careers</a></li>
                  <li><a>Contact</a></li>
                </ul>
              </details>
            </li>

            <li><a>See Our Pricing</a></li>
          </ul>

          <!-- RIGHT BUTTON -->
          <div>
            <button class="btn btn-primary rounded-full px-8">SIGNUP</button>
          </div>

        </div>
      </div>

      <!-- HERO SECTION -->
      <section
        class="relative text-white overflow-hidden"
        style="background: linear-gradient(135deg, #1e4d7b 0%, #2563a8 50%, #3b7ec4 100%);"
      >
        <div class="max-w-7xl mx-auto w-full px-4 py-28 relative">

          <!-- LEFT HERO CONTENT -->
          <div class="max-w-xl">
            <h1 class="text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Operate at a Whole New Level.
            </h1>

            <p class="text-lg opacity-90 mb-10">
              Lower fuel costs, boost efficiency, track your equipment, and more. All on one platform.
            </p>

            <div class="flex gap-4">
              <button class="btn bg-[#1a3a5c] hover:bg-[#0d2237] text-white border-none rounded-full px-10">
                GET STARTED
              </button>

              <button class="btn btn-outline border-white text-white rounded-full px-10 hover:bg-white hover:text-[#2563a8]">
                LEARN MORE
              </button>
            </div>
          </div>

          <!-- DECORATIVE TRUCK SVG -->
          <div class="absolute right-4 top-1/2 -translate-y-1/2 opacity-20 hidden lg:block pointer-events-none">
          </div>

        </div>

        <!-- BOTTOM WAVE -->
        <svg viewBox="0 0 1440 120" class="w-full">
          <path d="M0,64 C240,96 480,96 720,64 C960,32 1200,32 1440,64 L1440,120 L0,120 Z" fill="white"/>
        </svg>
      </section>

    </div>

  </div>
</template>

<script>
export default {
  name: "IndexPage",
};
</script>
