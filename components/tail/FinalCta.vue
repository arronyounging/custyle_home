<template>
  <section class="relative overflow-hidden" style="background: linear-gradient(180deg, #F8F7FB 0%, #0F0B1A 8%, #1A0E3A 50%, #2D1260 100%)">
    <div class="max-w-[680px] mx-auto px-6 py-24 lg:py-28 text-center relative z-10">
      <!-- Title -->
      <h2 class="scroll-animate font-display font-bold text-[30px] md:text-[36px] lg:text-[44px] text-white leading-tight">
        Your Next Merch Is <span class="text-purple-300">One Chat Away</span>
      </h2>

      <!-- Subtitle -->
      <p class="scroll-animate text-lg text-white/60 mt-4 max-w-[480px] mx-auto" data-delay="0.15">
        Describe your idea, and let AI do the rest. Free to start.
      </p>

      <!-- Simplified input box -->
      <div class="scroll-animate mt-10 max-w-[560px] mx-auto" data-delay="0.25">
        <div class="flex items-center bg-white rounded-2xl shadow-hero-input overflow-hidden">
          <input
            v-model="inputText"
            type="text"
            placeholder="A cyberpunk cat on a hoodie..."
            class="flex-1 px-5 py-4 text-[15px] text-neutral-700 placeholder:text-neutral-500 outline-none bg-transparent"
            @keydown.enter="handleSubmit"
          />
          <button
            class="w-11 h-11 mr-2 rounded-full bg-gradient-cta flex items-center justify-center shrink-0 transition-all duration-200"
            :class="inputText.trim() ? 'opacity-100 hover:scale-105 cursor-pointer' : 'opacity-40 cursor-not-allowed'"
            :disabled="!inputText.trim()"
            @click="handleSubmit"
          >
            <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Glow decoration -->
    <div class="absolute top-1/2 right-0 -translate-y-1/2 w-[400px] h-[400px] pointer-events-none animate-glow-breathe" style="background: radial-gradient(circle, rgba(123,60,253,0.1) 0%, transparent 70%)" />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const inputText = ref('')

function handleSubmit() {
  if (!inputText.value.trim()) return
  navigateTo(`/create?prompt=${encodeURIComponent(inputText.value.trim())}`)
}
</script>
