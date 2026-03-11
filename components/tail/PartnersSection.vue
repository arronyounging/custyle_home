<template>
  <section v-if="partners.length >= 2" class="bg-neutral-50 py-12">
    <div class="max-w-[1200px] mx-auto px-6 text-center">
      <p class="text-sm font-medium text-neutral-400 tracking-wider uppercase mb-8 scroll-animate">
        Trusted Partners
      </p>
      <div class="flex items-center justify-center gap-12 md:gap-16">
        <div
          v-for="(partner, i) in partners"
          :key="partner.name"
          class="scroll-animate grayscale opacity-45 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer"
          :data-delay="(i * 0.1).toFixed(2)"
        >
          <!-- Placeholder logo text -->
          <span class="text-lg font-bold text-neutral-600" style="height: 28px; line-height: 28px;">
            {{ partner.name }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const partners = [
  { name: 'Printful', url: 'https://printful.com' },
  { name: 'Stripe', url: 'https://stripe.com' },
]
</script>
