<template>
  <section v-if="hasTestimonials" class="bg-neutral-50 py-20">
    <div class="max-w-[1200px] mx-auto px-6">
      <SectionHeader
        pill="❤️ Loved by Creators"
        subtitle="See what our community has to say."
        subtitle-max-width="400px"
      >
        <template #title>
          Creators Love <span class="text-purple-500">Custyle</span>
        </template>
      </SectionHeader>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        <div
          v-for="(testimonial, i) in testimonials"
          :key="i"
          class="scroll-animate-card bg-white rounded-2xl border border-neutral-100 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 p-7"
          :data-delay="(i * 0.1).toFixed(2)"
        >
          <!-- Quote icon -->
          <span class="text-3xl text-purple-200 font-serif leading-none">"</span>

          <!-- Quote text -->
          <p class="text-[15px] text-neutral-700 leading-relaxed mt-2 line-clamp-4">
            {{ testimonial.quote }}
          </p>

          <!-- Divider -->
          <div class="border-t border-neutral-100 mt-5 pt-4 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-neutral-200 shrink-0" />
              <div>
                <p class="text-sm font-semibold text-neutral-950">{{ testimonial.userName }}</p>
                <p class="text-[13px] text-purple-500">@{{ testimonial.userHandle }}</p>
              </div>
            </div>
            <div class="w-9 h-9 rounded-lg bg-neutral-100 shrink-0" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'

// Will be replaced with real data when available
const testimonials = [
  { quote: 'I made a custom hoodie with my cat\'s face in literally 30 seconds. The quality when it arrived was insane!', userName: 'Alex Chen', userHandle: 'alexchen' },
  { quote: 'As a small business owner, Custyle saved me hundreds on branded merch. The AI designs are better than what I paid a designer for.', userName: 'Jordan Lee', userHandle: 'jordanl' },
  { quote: 'The AI try-on feature is game-changing. I could see exactly how my design looked before ordering. No surprises!', userName: 'Mika Tanaka', userHandle: 'mikat' },
]

// Set to false to hide module when no real data
const hasTestimonials = computed(() => false)
</script>
