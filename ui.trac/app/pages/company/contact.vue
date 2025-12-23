<script setup lang="ts">
import siteInfo from "~/site-info.json";

definePageMeta({
  title: "Get in touch",
});
</script>

<template>
  <!-- HERO SECTION   -->
  <section class="relative bg-primary text-white py-20 px-4 overflow-hidden">
    <!-- Decorative Contact Icon -->
    <div class="absolute top-20 right-20 opacity-10 hidden lg:block">
      <Icon name="mdi:account-box-outline" class="text-[280px]" />
    </div>

    <div class="max-w-7xl mx-auto relative z-10">
      <!-- Breadcrumb -->
      <div class="text-sm breadcrumbs mb-8">
        <ul>
          <li><a class="opacity-70 hover:opacity-100">Home</a></li>
          <li>CONTACT</li>
        </ul>
      </div>

      <div class="max-w-2xl">
        <h1 class="text-4xl lg:text-5xl font-bold mb-6">Get In Touch</h1>
        <p class="text-lg opacity-90">
          Have questions? We're here to help. Reach out to our team and we'll
          get back to you as soon as possible.
        </p>
      </div>
    </div>
  </section>

  <!-- CONTACT INFO CARDS  -->
  <section class="bg-base-100 py-20 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <!-- Phone Card -->
        <div
          class="card bg-base-200 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body items-center text-center">
            <div
              class="bg-primary/12 size-16 rounded-full flex items-center justify-center mb-3"
            >
              <Icon name="lucide:phone" class="text-3xl text-[#0f2e52]" />
            </div>
            <h3 class="card-title text-xl">Phone</h3>
            <p class="text-base-content/70 text-sm mb-2">Call us anytime</p>
            <a
              :href="`tel:${siteInfo.phones[0]}`"
              class="font-bold text-primary hover:underline"
              >{{ siteInfo.phones[0] }}</a
            >
            <p class="text-sm text-base-content/60">(1-800-872-2545)</p>
          </div>
        </div>

        <!-- Email Card -->
        <div
          class="card bg-base-200 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body items-center text-center">
            <div
              class="bg-secondary/10 size-16 rounded-full flex items-center justify-center mb-3"
            >
              <Icon name="lucide:mail" class="text-3xl text-secondary" />
            </div>
            <h3 class="card-title text-xl">Email</h3>
            <p class="text-base-content/70 text-sm mb-2">Send us a message</p>
            <a
              :href="`mailto:${siteInfo.email}`"
              class="font-bold text-secondary hover:underline"
              >{{ siteInfo.email }}</a
            >
            <p class="text-sm text-base-content/60">Response within 24h</p>
          </div>
        </div>

        <!-- Address Card -->
        <div
          class="card bg-base-200 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body items-center text-center">
            <div
              class="bg-success/10 w-16 h-16 rounded-full flex items-center justify-center mb-3"
            >
              <Icon name="mdi:map-marker" class="text-3xl text-success" />
            </div>
            <h3 class="card-title text-xl">Address</h3>
            <p class="text-base-content/70 text-sm mb-2">Visit our office</p>
            <p class="font-semibold text-base-content/90">
              {{ siteInfo.address }}
            </p>
            <p class="text-sm text-base-content/60">Profound Associate</p>
          </div>
        </div>
      </div>

      <!-- Schedule Demo Button -->
      <div class="text-center">
        <button class="btn capitalize btn-lg btn-primary rounded-lg px-10">
          {{ "Schedule a Demo" }}
        </button>
      </div>
    </div>
  </section>

  <!-- HOW CAN WE HELP  -->
  <section class="bg-base-200 py-20 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl lg:text-4xl font-bold mb-4">
          {{ "How Can We Help?" }}
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <!-- Support Card -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body">
            <div class="flex items-start gap-4 mb-4">
              <div
                class="bg-primary/16 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <Icon name="mdi:help-circle" class="text-3xl text-primary" />
              </div>
              <div>
                <h3 class="card-title text-xl mb-2">Support</h3>
              </div>
            </div>
            <p class="text-base-content/70 mb-4">
              Technical support for existing customers. Our team is available
              24/7 to assist with any issues or questions.
            </p>
            <a
              href="mailto:support@trac45.com"
              class="link link-primary font-semibold no-underline hover:underline"
            >
              support@trac45.com
            </a>
          </div>
        </div>

        <!-- Sales & Enquiry Card -->
        <div
          class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div class="card-body">
            <div class="flex items-start gap-4 mb-4">
              <div
                class="bg-secondary/16 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <Icon name="mdi:message-text" class="text-3xl text-secondary" />
              </div>
              <div>
                <h3 class="card-title text-xl mb-2">Sales & Enquiry</h3>
              </div>
            </div>
            <p class="text-base-content/70 mb-4">
              Interested in our solutions? Contact our sales team to learn more
              about how Track45 can help your business.
            </p>
            <a
              href="mailto:sales@trac45.com"
              class="link text-secondary font-semibold no-underline hover:underline"
            >
              sales@trac45.com
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CONTACT FORM  -->
  <section class="bg-base-100 py-20 px-4">
    <div class="max-w-4xl mx-auto">
      <div class="text-center mb-12">
        <h2 class="text-3xl lg:text-4xl font-bold mb-4">Send Us A Message</h2>
        <p class="text-lg text-base-content/70">
          Fill out the form below and we'll get back to you within 24 hours
        </p>
      </div>

      <div class="card bg-base-200 shadow-xl">
        <div class="card-body p-8 lg:p-12">
          <form class="space-y-6">
            <!-- Name and Email Row -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="form-control">
                <label class="label">
                  <span class="label-text font-semibold">Your Name *</span>
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  class="input input-bordered bg-base-100 w-full"
                  required
                />
              </div>
              <div class="form-control">
                <label class="label">
                  <span class="label-text font-semibold">Your Email *</span>
                </label>
                <input
                  type="email"
                  placeholder="john@company.com"
                  class="input input-bordered bg-base-100 w-full"
                  required
                />
              </div>
            </div>

            <!-- Company Name and Phone Row -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="form-control">
                <label class="label">
                  <span class="label-text font-semibold">Company Name</span>
                </label>
                <input
                  type="text"
                  placeholder="Your Company"
                  class="input input-bordered bg-base-100 w-full"
                />
              </div>
              <div class="form-control">
                <label class="label">
                  <span class="label-text font-semibold">Phone Number</span>
                </label>
                <input
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  class="input input-bordered bg-base-100 w-full"
                />
              </div>
            </div>

            <!-- Subject -->
            <div class="form-control">
              <label class="label">
                <span class="label-text font-semibold">Subject *</span>
              </label>
              <input
                type="text"
                placeholder="How can we help you?"
                class="input input-bordered bg-base-100 w-full"
                required
              />
            </div>

            <!-- Message -->
            <div class="form-control">
              <label class="label">
                <span class="label-text font-semibold">Your Message *</span>
              </label>
              <textarea
                class="textarea textarea-bordered bg-base-100 w-full"
                placeholder="Tell us more about your needs..."
                rows="5"
                required
              ></textarea>
            </div>

            <!-- Submit Button -->
            <div class="form-control">
              <button type="submit" class="btn btn-neutral w-full text-base">
                <Icon name="mdi:send" class="text-xl" />
                Submit Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>

  <!-- READY TO START  -->
  <section class="bg-base-200 py-20 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl lg:text-4xl font-bold mb-4">
          Ready To Start Your Project?
        </h2>
        <p class="text-lg text-base-content/70">
          Let's discuss how Trac45 can transform your fleet operations
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Office Information Card -->
        <div class="card bg-base-100 shadow-lg">
          <div class="card-body p-8">
            <h3 class="card-title text-2xl mb-6">Office Information</h3>

            <div class="space-y-6">
              <!-- Address -->
              <div class="flex items-start gap-4">
                <Icon
                  name="mdi:map-marker"
                  class="text-2xl text-primary flex-shrink-0 mt-1"
                />
                <div>
                  <h4 class="font-semibold mb-1">Company Address</h4>
                  <p class="text-base-content/70">
                    {{ siteInfo.address }}
                  </p>
                </div>
              </div>

              <!-- Phone -->
              <div class="flex items-start gap-4">
                <Icon
                  name="mdi:phone"
                  class="text-2xl text-primary flex-shrink-0 mt-1"
                />
                <div>
                  <h4 class="font-semibold mb-1">Contact Phone</h4>
                  <p class="text-base-content/70">1-800-TRAC45</p>
                  <p class="text-sm text-base-content/60">
                    Toll-Free ({{ siteInfo.phones[0] }})
                  </p>
                </div>
              </div>

              <!-- Email -->
              <div class="flex items-start gap-4">
                <Icon
                  name="mdi:email"
                  class="text-2xl text-primary flex-shrink-0 mt-1"
                />
                <div>
                  <h4 class="font-semibold mb-1">Email Address</h4>
                  <p class="text-base-content/70">{{ siteInfo.email }}</p>
                </div>
              </div>

              <!-- Working Hours -->
              <div class="flex items-start gap-4">
                <Icon
                  name="mdi:clock"
                  class="text-2xl text-primary flex-shrink-0 mt-1"
                />
                <div>
                  <h4 class="font-semibold mb-1">Working Hours</h4>
                  <p class="text-base-content/70">
                    Monday - Friday: 8:00 AM - 6:00 PM
                  </p>
                  <p class="text-base-content/70">
                    Saturday: 9:00 AM - 3:00 PM
                  </p>
                  <p class="text-sm text-base-content/60 mt-1">
                    24/7 Technical Support Available
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Why Contact Us Card -->
        <div class="card bg-primary text-white shadow-lg">
          <div class="card-body p-8">
            <h3 class="card-title text-2xl mb-6">Why Contact Us?</h3>

            <div class="space-y-4">
              <div class="flex items-start gap-3">
                <Icon
                  name="mdi:check-circle"
                  class="text-2xl text-success flex-shrink-0 mt-0.5"
                />
                <p class="opacity-95">
                  Expert consultation on fleet management solutions
                </p>
              </div>

              <div class="flex items-start gap-3">
                <Icon
                  name="mdi:check-circle"
                  class="text-2xl text-success flex-shrink-0 mt-0.5"
                />
                <p class="opacity-95">
                  Custom pricing and package recommendations
                </p>
              </div>

              <div class="flex items-start gap-3">
                <Icon
                  name="mdi:check-circle"
                  class="text-2xl text-success flex-shrink-0 mt-0.5"
                />
                <p class="opacity-95">Free demo and product walkthrough</p>
              </div>

              <div class="flex items-start gap-3">
                <Icon
                  name="mdi:check-circle"
                  class="text-2xl text-success flex-shrink-0 mt-0.5"
                />
                <p class="opacity-95">Technical support and troubleshooting</p>
              </div>

              <div class="flex items-start gap-3">
                <Icon
                  name="mdi:check-circle"
                  class="text-2xl text-success flex-shrink-0 mt-0.5"
                />
                <p class="opacity-95">Partnership and enterprise inquiries</p>
              </div>
            </div>

            <div class="mt-8">
              <button
                class="btn bg-white text-primary hover:bg-gray-100 border-none rounded-md w-full"
              >
                Schedule A Call
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
