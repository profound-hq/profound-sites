<script setup lang="ts">
</script>

<template>
  <div class="min-h-screen bg-base-100">
    <!-- Navbar -->
    <Navbar />

    <!--  HERO SECTION  -->
    <section class="relative bg-primary text-white py-24 px-4 overflow-hidden">
      <!-- Background Pattern -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle, rgba(255,255,255,0.15) 2px, transparent 2px); background-size: 50px 50px;"></div>
      </div>

      <!-- Decorative Target Icon -->
      <div class="absolute top-20 right-20 opacity-15 hidden lg:block">
        <Icon name="mdi:target" class="text-[220px]" />
      </div>

      <div class="max-w-7xl mx-auto relative z-10">
        <!-- Breadcrumb -->
        <div class="text-sm breadcrumbs mb-8">
          <ul>
            <li><a class="opacity-70 hover:opacity-100">Home</a></li>
            <li><a class="opacity-70 hover:opacity-100">Company</a></li>
            <li>ABOUT US</li>
          </ul>
        </div>

        <div class="max-w-2xl">
          <h1 class="text-4xl lg:text-6xl font-bold mb-6">
            Who We Are
          </h1>
          <p class="text-lg lg:text-xl opacity-95 mb-8">
            Leading the future of fleet management with innovative technology and unwavering 
            commitment to excellence
          </p>
          <button class="btn capitalize btn-lg btn-error px-10">
              {{ 'Learn More About Trac45' }}
          </button> 
        </div>
      </div>
    </section>

    <!--  OUR STORY SECTION  -->
    <section class="bg-base-100 py-20 px-4">
      <div class="max-w-7xl mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <!-- Left: Story Text -->
          <div>
            <h2 class="text-3xl lg:text-4xl font-bold mb-6">Our Story</h2>
            <div class="space-y-4 text-base-content/70 leading-relaxed">
              <p>
                Founded in 2012, Trac45 began with a simple yet powerful vision: to transform how businesses 
                manage their fleets through innovative GPS tracking and telematics solutions.
              </p>
              <p>
                What started as a small team of technology enthusiasts has grown into a leading provider of 
                fleet management solutions, serving thousands of businesses across the nation. Our journey has 
                been marked by continuous innovation, unwavering commitment to customer success, and a passion 
                for solving real-world challenges.
              </p>
              <p>
                Today, we're proud to be at the forefront of fleet technology, helping businesses of all sizes 
                optimize their operations, reduce costs, and improve safety through our comprehensive suite of 
                solutions.
              </p>
            </div>
          </div>

          <!-- Right: Illustration -->
          <div class="flex justify-center lg:justify-end">
            <div class="card bg-base-200 w-full max-w-md p-8 border-4 border-primary rounded-3xl">
              <div class="flex justify-center items-center h-64">
                <div class="relative">
                  <div class="w-32 h-32 bg-blue-200 rounded-full flex items-center justify-center">
                    <Icon name="mdi:chart-line" class="text-7xl text-primary" />
                  </div>
                  <!-- Growth Line -->
                  <svg class="absolute -bottom-16 -right-16 w-48 h-32" viewBox="0 0 200 120">
                    <path d="M20,100 L60,80 L100,60 L140,40 L180,20" 
                          stroke="#ef4444" 
                          stroke-width="4" 
                          fill="none" 
                          stroke-linecap="round"/>
                    <circle cx="20" cy="100" r="6" fill="#ef4444"/>
                    <circle cx="60" cy="80" r="6" fill="#ef4444"/>
                    <circle cx="100" cy="60" r="6" fill="#ef4444"/>
                    <circle cx="140" cy="40" r="6" fill="#ef4444"/>
                    <circle cx="180" cy="20" r="6" fill="#ef4444"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- OUR JOURNEY TIMELINE -->
    <section class="bg-base-200 py-20 px-4">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold mb-4">Our Journey</h2>
        </div>

        <!-- Timeline -->
        <div class="relative">
          <!-- Vertical Line -->
          <div class="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-base-300"></div>

          <!-- Timeline Items -->
          <div class="space-y-16">
            
            <!-- 2012 - Left Side -->
            <div class="grid grid-cols-2 gap-8 items-center">
              <div class="text-right">
                <div class="card bg-base-100 shadow-lg p-6">
                  <h3 class="text-2xl font-bold text-primary mb-2">2012</h3>
                  <h4 class="font-bold text-lg mb-2">Track45 Founded</h4>
                  <p class="text-sm text-base-content/70">Started with a vision to revolutionize fleet management</p>
                </div>
              </div>
              <div class="relative">
                <div class="absolute left-0 transform -translate-x-1/2 w-4 h-4 bg-red-600 rounded-full ring-4 ring-base-200"></div>
              </div>
            </div>

            <!-- 2015 - Right Side -->
            <div class="grid grid-cols-2 gap-8 items-center">
              <div class="relative">
                <div class="absolute right-0 transform translate-x-1/2 w-4 h-4 bg-red-600 rounded-full ring-4 ring-base-200"></div>
              </div>
              <div>
                <div class="card bg-base-100 shadow-lg p-6">
                  <h3 class="text-2xl font-bold text-primary mb-2">2015</h3>
                  <h4 class="font-bold text-lg mb-2">10,000 Installations</h4>
                  <p class="text-sm text-base-content/70">Reached a major milestone in customer adoption</p>
                </div>
              </div>
            </div>

            <!-- 2018 - Left Side -->
            <div class="grid grid-cols-2 gap-8 items-center">
              <div class="text-right">
                <div class="card bg-base-100 shadow-lg p-6">
                  <h3 class="text-2xl font-bold text-primary mb-2">2018</h3>
                  <h4 class="font-bold text-lg mb-2">National Expansion</h4>
                  <p class="text-sm text-base-content/70">Expanded operations across the country</p>
                </div>
              </div>
              <div class="relative">
                <div class="absolute left-0 transform -translate-x-1/2 w-4 h-4 bg-red-600 rounded-full ring-4 ring-base-200"></div>
              </div>
            </div>

            <!-- 2021 - Right Side -->
            <div class="grid grid-cols-2 gap-8 items-center">
              <div class="relative">
                <div class="absolute right-0 transform translate-x-1/2 w-4 h-4 bg-red-600 rounded-full ring-4 ring-base-200"></div>
              </div>
              <div>
                <div class="card bg-base-100 shadow-lg p-6">
                  <h3 class="text-2xl font-bold text-primary mb-2">2021</h3>
                  <h4 class="font-bold text-lg mb-2">AI Integration</h4>
                  <p class="text-sm text-base-content/70">Launched predictive analytics and AI-powered features</p>
                </div>
              </div>
            </div>

            <!-- 2024 - Left Side -->
            <div class="grid grid-cols-2 gap-8 items-center">
              <div class="text-right">
                <div class="card bg-base-100 shadow-lg p-6">
                  <h3 class="text-2xl font-bold text-[#1e4976] mb-2">2024</h3>
                  <h4 class="font-bold text-lg mb-2">Industry Leader</h4>
                  <p class="text-sm text-base-content/70">Recognized as the leading fleet technology provider</p>
                </div>
              </div>
              <div class="relative">
                <div class="absolute left-0 transform -translate-x-1/2 w-4 h-4 bg-red-600 rounded-full ring-4 ring-base-200"></div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

    <!-- MISSION & VISION  -->
    <section class="bg-base-100 py-20 px-4">
      <div class="max-w-6xl mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <!-- Our Mission -->
          <div class="card bg-base-100 shadow-lg border border-base-300">
            <div class="card-body p-8">
              <div class="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Icon name="mdi:target" class="text-4xl text-[#1e4976]" />
              </div>
              <h3 class="card-title text-2xl mb-4">Our Mission</h3>
              <p class="text-base-content/70 leading-relaxed">
                To empower businesses with innovative fleet management solutions that drive efficiency, enhance safety, 
                and deliver measurable results. We're committed to providing technology that makes a real difference in 
                our customers' operations.
              </p>
            </div>
          </div>

          <!-- Our Vision -->
          <div class="card bg-base-100 shadow-lg border border-base-300">
            <div class="card-body p-8">
              <div class="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Icon name="mdi:eye" class="text-4xl text-red-600" />
              </div>
              <h3 class="card-title text-2xl mb-4">Our Vision</h3>
              <p class="text-base-content/70 leading-relaxed">
                To be the most trusted and innovative fleet technology provider, setting new standards for excellence 
                in the industry. We envision a future where every business has access to world-class fleet management 
                solutions.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- OUR CORE VALUES  -->
    <section class="bg-base-200 py-10 px-4">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold mb-4">Our Core Values</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          <!-- Innovation -->
          <div class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
            <div class="card-body items-center text-center">
              <div class="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Icon name="mdi:lightbulb" class="text-3xl text-primary" />
              </div>
              <h3 class="card-title text-xl mb-3">Innovation</h3>
              <p class="text-base-content/70 text-sm">
                Continuously pushing boundaries with cutting-edge technology
              </p>
            </div>
          </div>

          <!-- Integrity -->
          <div class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
            <div class="card-body items-center text-center">
              <div class="bg-primary w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Icon name="mdi:shield-check" class="text-3xl text-white" />
              </div>
              <h3 class="card-title text-xl mb-3">Integrity</h3>
              <p class="text-base-content/70 text-sm">
                Operating with honesty and transparency in everything we do
              </p>
            </div>
          </div>

          <!-- Reliability -->
          <div class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
            <div class="card-body items-center text-center">
              <div class="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Icon name="mdi:medal" class="text-3xl text-primary" />
              </div>
              <h3 class="card-title text-xl mb-3">Reliability</h3>
              <p class="text-base-content/70 text-sm">
                Delivering consistent, dependable solutions our customers trust
              </p>
            </div>
          </div>

          <!-- Customer Focus -->
          <div class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
            <div class="card-body items-center text-center">
              <div class="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Icon name="mdi:account-group" class="text-3xl text-primary" />
              </div>
              <h3 class="card-title text-xl mb-3">Customer Focus</h3>
              <p class="text-base-content/70 text-sm">
                Putting our customers' needs at the heart of our business
              </p>
            </div>
          </div>

          <!-- Excellence -->
          <div class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
            <div class="card-body items-center text-center">
              <div class="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Icon name="mdi:lightning-bolt" class="text-3xl text-primary" />
              </div>
              <h3 class="card-title text-xl mb-3">Excellence</h3>
              <p class="text-base-content/70 text-sm">
                Striving for the highest standards in quality and service
              </p>
            </div>
          </div>

          <!-- Accountability -->
          <div class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
            <div class="card-body items-center text-center">
              <div class="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Icon name="mdi:target" class="text-3xl text-primary" />
              </div>
              <h3 class="card-title text-xl mb-3">Accountability</h3>
              <p class="text-base-content/70 text-sm">
                Taking responsibility for our commitments and outcomes
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- MEET OUR TEAM -->
    <section class="bg-base-100 py-10 px-4">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold mb-4">Meet Our Team</h2>
          <p class="text-base-content/70">Passionate professionals dedicated to your success</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          <!-- Team Member 1 -->
          <div class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
            <figure class="bg-primary h-64 flex items-center justify-center">
              <img src="https://via.placeholder.com/400x300/1e4976/FFFFFF?text=Michael+Anderson" alt="Michael Anderson" class="w-full h-full object-cover"/>
            </figure>
            <div class="card-body">
              <h3 class="card-title">Michael Anderson</h3>
              <p class="text-sm text-base-content/70 mb-3">CEO & Founder</p>
              <a href="#" class="text-[#0077b5] hover:text-[#006399]">
                <Icon name="mdi:linkedin" class="text-2xl" />
              </a>
            </div>
          </div>

          <!-- Team Member 2 -->
          <div class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
            <figure class="bg-[#1e4976] h-64 flex items-center justify-center">
              <img src="https://via.placeholder.com/400x300/1e4976/FFFFFF?text=Sarah+Chen" alt="Sarah Chen" class="w-full h-full object-cover"/>
            </figure>
            <div class="card-body">
              <h3 class="card-title">Sarah Chen</h3>
              <p class="text-sm text-base-content/70 mb-3">Chief Technology Officer</p>
              <a href="#" class="text-[#0077b5] hover:text-[#006399]">
                <Icon name="mdi:linkedin" class="text-2xl" />
              </a>
            </div>
          </div>

          <!-- Team Member 3 -->
          <div class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
            <figure class="bg-[#1e4976] h-64 flex items-center justify-center">
              <img src="https://via.placeholder.com/400x300/1e4976/FFFFFF?text=David+Martinez" alt="David Martinez" class="w-full h-full object-cover"/>
            </figure>
            <div class="card-body">
              <h3 class="card-title">David Martinez</h3>
              <p class="text-sm text-base-content/70 mb-3">VP of Operations</p>
              <a href="#" class="text-[#0077b5] hover:text-[#006399]">
                <Icon name="mdi:linkedin" class="text-2xl" />
              </a>
            </div>
          </div>

          <!-- Team Member 4 -->
          <div class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
            <figure class="bg-[#1e4976] h-64 flex items-center justify-center">
              <img src="https://via.placeholder.com/400x300/1e4976/FFFFFF?text=Emily+Johnson" alt="Emily Johnson" class="w-full h-full object-cover"/>
            </figure>
            <div class="card-body">
              <h3 class="card-title">Emily Johnson</h3>
              <p class="text-sm text-base-content/70 mb-3">Head of Customer Success</p>
              <a href="#" class="text-[#0077b5] hover:text-[#006399]">
                <Icon name="mdi:linkedin" class="text-2xl" />
              </a>
            </div>
          </div>

          <!-- Team Member 5 -->
          <div class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
            <figure class="bg-primary h-64 flex items-center justify-center">
              <img src="https://via.placeholder.com/400x300/1e4976/FFFFFF?text=Robert+Taylor" alt="Robert Taylor" class="w-full h-full object-cover"/>
            </figure>
            <div class="card-body">
              <h3 class="card-title">Robert Taylor</h3>
              <p class="text-sm text-base-content/70 mb-3">Lead Engineer</p>
              <a href="#" class="text-[#0077b5] hover:text-[#006399]">
                <Icon name="mdi:linkedin" class="text-2xl" />
              </a>
            </div>
          </div>

          <!-- Team Member 6 -->
          <div class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
            <figure class="bg-primary h-64 flex items-center justify-center">
              <img src="https://via.placeholder.com/400x300/1e4976/FFFFFF?text=Lisa+Williams" alt="Lisa Williams" class="w-full h-full object-cover"/>
            </figure>
            <div class="card-body">
              <h3 class="card-title">Lisa Williams</h3>
              <p class="text-sm text-base-content/70 mb-3">Marketing Director</p>
              <a href="#" class="text-[#0077b5] hover:text-[#006399]">
                <Icon name="mdi:linkedin" class="text-2xl" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- WHY CHOOSE TRAC45  -->
    <section class="bg-base-200 py-10 px-4">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold mb-4">Why Choose Trac45</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <!-- 24/7 Support -->
          <div class="text-center">
            <div class="bg-blue-primary w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="mdi:clock" class="text-4xl text-primary" />
            </div>
            <h3 class="font-bold text-xl mb-2">24/7 Support</h3>
            <p class="text-base-content/70 text-sm">
              Round-the-clock customer support and technical assistance
            </p>
          </div>

          <!-- Real-Time Tracking -->
          <div class="text-center">
            <div class="bg-blue-primary w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="mdi:chart-line" class="text-4xl text-primary" />
            </div>
            <h3 class="font-bold text-xl mb-2">Real-Time Tracking</h3>
            <p class="text-base-content/70 text-sm">
              Live GPS tracking with instant updates and alerts
            </p>
          </div>

          <!-- Scalability -->
          <div class="text-center">
            <div class="bg-blue-primary w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="mdi:lightning-bolt" class="text-4xl text-primary" />
            </div>
            <h3 class="font-bold text-xl mb-2">Scalability</h3>
            <p class="text-base-content/70 text-sm">
              Solutions that grow with your business needs
            </p>
          </div>

          <!-- Proven Results -->
          <div class="text-center">
            <div class="bg-blue-primary w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="mdi:check-circle" class="text-4xl text-primary" />
            </div>
            <h3 class="font-bold text-xl mb-2">Proven Results</h3>
            <p class="text-base-content/70 text-sm">
              Track record of improving fleet efficiency by 30%+
            </p>
          </div>

        </div>
      </div>
    </section>

    <!--   CTA SECTION    -->
    <section class="bg-primary text-white py-20 px-4">
      <div class="max-w-5xl mx-auto text-center">
        <h2 class="text-3xl lg:text-4xl font-bold mb-4">
          Join Thousands of Satisfied Customers
        </h2>
        <p class="text-lg mb-10 opacity-90">
          Experience the Track45 difference and transform your fleet operations today
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <button class="btn bg-red-600 hover:bg-red-700 text-white border-none rounded-md px-10">
            GET STARTED TODAY
          </button>
          <button class="btn bg-white text-[#1e4976] hover:bg-gray-100 border-none rounded-md px-10">
            CONTACT US
          </button>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <Footer />
  </div>
</template>