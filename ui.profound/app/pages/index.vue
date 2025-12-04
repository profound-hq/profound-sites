<template>
  <div class="min-h-screen bg-base-100">
    <!-- Navbar -->
    <Navbar />

    <!-- HERO SECTION -->
     <section class="relative bg-[#1a365d] text-white pt-32 pb-48 overflow-hidden">

    <!-- Background Icons + Grid -->
    <div class="absolute inset-0 opacity-10 pointer-events-none">

      <!-- Grid Pattern -->
      <div class="absolute inset-0"
        style="background-image:
          linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 60px 60px;">
      </div>

      <!-- Shield Left -->
      <svg class="absolute top-28 left-20 w-[350px] h-[350px]" viewBox="0 0 200 220" fill="none">
        <path d="M100 10 L170 40 L170 100 Q170 160 100 210 Q30 160 30 100 L30 40 Z"
              stroke="currentColor" stroke-width="2" fill="none" />
      </svg>

      <!-- Shield Right -->
      <svg class="absolute bottom-24 right-10 w-[350px] h-[350px]" viewBox="0 0 200 220" fill="none">
        <path d="M100 10 L170 40 L170 100 Q170 160 100 210 Q30 160 30 100 L30 40 Z"
              stroke="currentColor" stroke-width="2" fill="none" />
      </svg>

      <!-- Lock Background Icon -->
      <svg class="absolute top-40 right-64 w-[260px] h-[260px]" viewBox="0 0 100 100" fill="none">
        <rect x="25" y="45" width="50" height="40" rx="6"
              stroke="currentColor" stroke-width="2" />
        <path d="M35 45 V35 Q35 20 50 20 Q65 20 65 35 V45"
              stroke="currentColor" stroke-width="2" fill="none" />
      </svg>

    </div>

    <!-- CONTENT -->
    <div class="max-w-7xl mx-auto relative z-10">
        <div class="text-center max-w-4xl mx-auto">
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
            Your Security Is Our Priority
          </h1>
          <p class="text-lg md:text-xl opacity-95 mb-12 leading-relaxed">
            Cutting-edge technology meets expert service to protect what matters most. 
            Experience peace of mind with our comprehensive security solutions.
          </p>
          
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <button class="btn bg-red-600 hover:bg-red-700 text-white border-none rounded-md px-10 text-lg">
              DISCOVER OUR SOLUTIONS
            </button>
            <button class="btn bg-white text-[#1e4976] hover:bg-gray-100 border-none rounded-md px-10 text-lg">
              GET A QUOTE
            </button>
          </div>
        </div>
      </div>

    <!-- Bottom Curve -->
    <div class="absolute bottom-0 left-0 w-full z-30">
      <svg viewBox="0 0 1440 320" class="w-full h-48 md:h-56" preserveAspectRatio="none">
        <path fill="#ffffff"
          d="M0,224 C360,320 720,160 1080,224 C1260,256 1440,192 1440,192 L1440,320 L0,320 Z">
        </path>
      </svg>
    </div>

  </section>

    <!-- WHY CHOOSE US -->
    <section class="bg-base-100 py-20 px-4">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Why Choose Us
          </h2>
          <p class="text-lg text-base-content/70 max-w-3xl mx-auto">
            Discover the advantages that make us the trusted choice for comprehensive security 
            <span class="text-primary underline decoration-2">solutions</span>.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <!-- Advanced Technology -->
          <div class="card bg-base-100 border border-base-300 hover:border-primary transition-colors shadow-sm hover:shadow-lg">
            <div class="card-body">
              <div class="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-4">
                <span class="iconify text-4xl text-[#1e4976]" data-icon="mdi:shield-lock"></span>
              </div>
              <h3 class="card-title text-xl mb-3">Advanced Technology</h3>
              <p class="text-base-content/70">
                State-of-the-art security systems powered by cutting-edge AI and machine learning technology.
              </p>
            </div>
          </div>

          <!-- Rapid Response -->
          <div class="card bg-base-100 border border-base-300 hover:border-primary transition-colors shadow-sm hover:shadow-lg">
            <div class="card-body">
              <div class="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-4">
                <span class="iconify text-4xl text-[#1e4976]" data-icon="mdi:clock-fast"></span>
              </div>
              <h3 class="card-title text-xl mb-3">Rapid Response</h3>
              <p class="text-base-content/70">
                24/7 monitoring and instant alert systems ensure immediate response to any security event.
              </p>
            </div>
          </div>

          <!-- Expert Assistance -->
          <div class="card bg-base-100 border border-base-300 hover:border-primary transition-colors shadow-sm hover:shadow-lg">
            <div class="card-body">
              <div class="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-4">
                <span class="iconify text-4xl text-[#1e4976]" data-icon="mdi:headset"></span>
              </div>
              <h3 class="card-title text-xl mb-3">Expert Assistance</h3>
              <p class="text-base-content/70">
                Our certified security professionals are always ready to help with installation and support.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- ========================= -->
    <!--   TESTIMONIALS & STATS    -->
    <!-- ========================= -->
    <section class="bg-base-200 py-20 px-4">
      <div class="max-w-7xl mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          <!-- Testimonial -->
          <div class="card bg-base-100 shadow-xl">
            <div class="card-body p-8">
              <span class="iconify text-6xl text-red-600 mb-4" data-icon="mdi:format-quote-open"></span>
              <p class="text-lg text-base-content/80 mb-8 leading-relaxed">
                "Profound Secure has been instrumental in safeguarding our business. Their team's professionalism, 
                expertise, and state-of-the-art technology have given us complete peace of mind. The 24/7 monitoring 
                service is exceptional, and their response time is unmatched."
              </p>
              <div class="flex items-center gap-4">
                <div class="avatar placeholder">
                  <div class="bg-[#1e4976] text-white rounded-full w-16">
                    <span class="text-2xl font-bold">JD</span>
                  </div>
                </div>
                <div>
                  <h4 class="font-bold text-lg">John Davidson</h4>
                  <p class="text-sm text-base-content/60">CEO, TechCorp Industries</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Statistics Grid -->
          <div class="grid grid-cols-2 gap-6">
            
            <!-- Projects Completed -->
            <div class="card bg-base-100 shadow-lg">
              <div class="card-body items-center text-center p-8">
                <div class="bg-[#1e4976] w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  <span class="iconify text-3xl text-white" data-icon="mdi:check-circle"></span>
                </div>
                <h3 class="text-4xl font-bold text-red-600 mb-2">500+</h3>
                <p class="text-base-content/70">Projects Completed</p>
              </div>
            </div>

            <!-- Happy Clients -->
            <div class="card bg-base-100 shadow-lg">
              <div class="card-body items-center text-center p-8">
                <div class="bg-[#1e4976] w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  <span class="iconify text-3xl text-white" data-icon="mdi:account-group"></span>
                </div>
                <h3 class="text-4xl font-bold text-red-600 mb-2">350+</h3>
                <p class="text-base-content/70">Happy Clients</p>
              </div>
            </div>

            <!-- Systems Installed -->
            <div class="card bg-base-100 shadow-lg">
              <div class="card-body items-center text-center p-8">
                <div class="bg-[#1e4976] w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  <span class="iconify text-3xl text-white" data-icon="mdi:server"></span>
                </div>
                <h3 class="text-4xl font-bold text-red-600 mb-2">1000+</h3>
                <p class="text-base-content/70">Systems Installed</p>
              </div>
            </div>

            <!-- Years of Service -->
            <div class="card bg-base-100 shadow-lg">
              <div class="card-body items-center text-center p-8">
                <div class="bg-[#1e4976] w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  <span class="iconify text-3xl text-white" data-icon="mdi:clock"></span>
                </div>
                <h3 class="text-4xl font-bold text-red-600 mb-2">15+</h3>
                <p class="text-base-content/70">Years of Service</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>

    <!-- ========================= -->
    <!-- OUR HIGHLIGHTED SERVICES  -->
    <!-- ========================= -->
    <section class="bg-base-100 py-20 px-4">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Our Highlighted Services
          </h2>
          <p class="text-lg text-base-content/70 max-w-3xl mx-auto">
            Comprehensive security solutions tailored to protect your property, assets, and peace of mind.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <!-- CCTV Systems -->
          <div class="card bg-base-100 border border-base-300 hover:shadow-xl transition-all group">
            <div class="card-body">
              <div class="bg-[#1e4976] w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-[#163858] transition-colors">
                <span class="iconify text-3xl text-white" data-icon="mdi:cctv"></span>
              </div>
              <h3 class="card-title text-xl mb-3">CCTV Systems</h3>
              <p class="text-base-content/70 mb-4">
                High-definition surveillance cameras with remote monitoring and intelligent motion detection.
              </p>
              <a href="#" class="link link-primary font-semibold inline-flex items-center gap-2 hover:gap-3 transition-all">
                Learn More
                <span class="iconify" data-icon="mdi:arrow-right"></span>
              </a>
            </div>
          </div>

          <!-- Access Control -->
          <div class="card bg-base-100 border border-base-300 hover:shadow-xl transition-all group">
            <div class="card-body">
              <div class="bg-red-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-red-700 transition-colors">
                <span class="iconify text-3xl text-white" data-icon="mdi:door"></span>
              </div>
              <h3 class="card-title text-xl mb-3">Access Control</h3>
              <p class="text-base-content/70 mb-4">
                Advanced biometric and card-based systems for secure entry management and tracking.
              </p>
              <a href="#" class="link link-primary font-semibold inline-flex items-center gap-2 hover:gap-3 transition-all">
                Learn More
                <span class="iconify" data-icon="mdi:arrow-right"></span>
              </a>
            </div>
          </div>

          <!-- Alarm Systems -->
          <div class="card bg-base-100 border border-base-300 hover:shadow-xl transition-all group">
            <div class="card-body">
              <div class="bg-[#1e4976] w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-[#163858] transition-colors">
                <span class="iconify text-3xl text-white" data-icon="mdi:bell-alert"></span>
              </div>
              <h3 class="card-title text-xl mb-3">Alarm Systems</h3>
              <p class="text-base-content/70 mb-4">
                Comprehensive intrusion detection with instant alerts and professional monitoring services.
              </p>
              <a href="#" class="link link-primary font-semibold inline-flex items-center gap-2 hover:gap-3 transition-all">
                Learn More
                <span class="iconify" data-icon="mdi:arrow-right"></span>
              </a>
            </div>
          </div>

          <!-- Hotel Automation -->
          <div class="card bg-base-100 border border-base-300 hover:shadow-xl transition-all group">
            <div class="card-body">
              <div class="bg-red-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-red-700 transition-colors">
                <span class="iconify text-3xl text-white" data-icon="mdi:home-automation"></span>
              </div>
              <h3 class="card-title text-xl mb-3">Hotel Automation</h3>
              <p class="text-base-content/70 mb-4">
                Smart building solutions for enhanced guest experience and operational efficiency.
              </p>
              <a href="#" class="link link-primary font-semibold inline-flex items-center gap-2 hover:gap-3 transition-all">
                Learn More
                <span class="iconify" data-icon="mdi:arrow-right"></span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- ========================= -->
    <!--   CTA SECTION             -->
    <!-- ========================= -->
    <section class="relative bg-[#1e4976] text-white py-24 px-4 overflow-hidden">
      <!-- Background Decorative Elements -->
      <div class="absolute inset-0 opacity-10">
        <svg class="absolute bottom-10 left-10 w-80 h-80" viewBox="0 0 200 220" fill="none">
          <path d="M100 10 L170 40 L170 100 Q170 160 100 210 Q30 160 30 100 L30 40 Z" 
                stroke="currentColor" 
                stroke-width="2"
                fill="none"/>
        </svg>
        <svg class="absolute top-10 right-32 w-64 h-64" viewBox="0 0 100 100" fill="none">
          <rect x="25" y="45" width="50" height="40" rx="5" stroke="currentColor" stroke-width="2"/>
          <path d="M35 45 V35 Q35 20 50 20 Q65 20 65 35 V45" stroke="currentColor" stroke-width="2" fill="none"/>
        </svg>
      </div>

      <div class="max-w-4xl mx-auto text-center relative z-10">
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
          Ready to Make Your Life Safe & Secure?
        </h2>
        <p class="text-lg md:text-xl opacity-95 mb-10 max-w-3xl mx-auto">
          Don't wait until it's too late. Get a comprehensive security assessment from our experts 
          and discover how we can protect what matters most to you.
        </p>
        <button class="btn bg-red-600 hover:bg-red-700 text-white border-none rounded-md px-12 text-lg">
          GET YOUR FREE ASSESSMENT
        </button>
      </div>
    </section>

   
  </div>
</template>

<script setup>
import Navbar from '../components/Navbar.vue';
</script>

<script>
// Load Iconify
if (typeof window !== 'undefined') {
  const script = document.createElement('script');
  script.src = 'https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js';
  document.head.appendChild(script);
}
</script>

<style scoped>
/* Smooth transitions */
.link {
  transition: gap 0.3s ease;
}

.card {
  transition: all 0.3s ease;
}
</style>