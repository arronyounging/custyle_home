<template>
  <section class="relative w-full h-screen min-h-[600px] overflow-hidden">
    <!-- Layer 0: Background -->
    <HeroBackground />

    <!-- Layer 1: Floating Products -->
    <HeroFloatingProducts />

    <!-- Layer 2: Center Mask -->
    <div class="absolute inset-0 z-[2] pointer-events-none"
      style="background: radial-gradient(ellipse 55% 60% at 50% 50%, rgba(15,11,26,0.85) 0%, rgba(15,11,26,0.4) 50%, transparent 100%)"
    />

    <!-- Layer 3: Content -->
    <HeroContent />

    <!-- Scroll indicator -->
    <div class="absolute bottom-6 left-1/2 -translate-x-1/2 z-[3] animate-bounce-down transition-opacity duration-300" :class="scrolled ? 'opacity-0' : 'opacity-30'">
      <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7" />
      </svg>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const scrolled = ref(false)

function handleScroll() {
  scrolled.value = window.scrollY > 50
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
