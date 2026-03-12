<template>
  <section class="bg-neutral-50 py-20 relative overflow-hidden transition-colors duration-800" :style="ambientStyle">
    <div class="max-w-[1200px] mx-auto px-6">
      <!-- Section Header -->
      <SectionHeader
        pill="🎯 Find Your Scene"
        subtitle="From pet portraits to brand merch — pick a scene and start creating in seconds."
        subtitle-max-width="580px"
      >
        <template #title>
          What Will <span class="text-purple-500">You</span> Create?
        </template>
      </SectionHeader>
    </div>

    <!-- Carousel container -->
    <div class="relative mt-12 scroll-animate" data-delay="0.15">
      <!-- Carousel track -->
      <div
        ref="trackRef"
        class="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory px-6 lg:px-[calc((100vw-1200px)/2+24px)]"
        @scroll="onScroll"
      >
        <SceneCard
          v-for="scene in scenes"
          :key="scene.id"
          :scene="scene"
          class="snap-center shrink-0"
        />
      </div>

      <!-- Navigation arrows (desktop only) -->
      <button
        class="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.1)] items-center justify-center hover:bg-purple-50 hover:scale-105 transition-all"
        :class="currentIndex <= 0 ? 'opacity-30 cursor-default' : 'cursor-pointer'"
        :disabled="currentIndex <= 0"
        @click="scrollTo(currentIndex - 1)"
      >
        <svg class="w-5 h-5 text-neutral-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
      </button>
      <button
        class="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.1)] items-center justify-center hover:bg-purple-50 hover:scale-105 transition-all"
        :class="currentIndex >= scenes.length - 1 ? 'opacity-30 cursor-default' : 'cursor-pointer'"
        :disabled="currentIndex >= scenes.length - 1"
        @click="scrollTo(currentIndex + 1)"
      >
        <svg class="w-5 h-5 text-neutral-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
      </button>

      <!-- Dots -->
      <div class="flex items-center justify-center gap-2 mt-6">
        <button
          v-for="(scene, i) in scenes"
          :key="scene.id"
          class="transition-all duration-300 rounded-full h-2"
          :class="currentIndex === i ? 'w-6 bg-purple-500' : 'w-2 bg-neutral-200'"
          @click="scrollTo(i)"
        />
      </div>
    </div>

    <!-- Scene ambient glow -->
    <div
      class="absolute inset-0 pointer-events-none transition-opacity duration-800"
      :style="{ background: `radial-gradient(ellipse 80% 60% at 50% 50%, ${currentAccentColor}, transparent 70%)`, opacity: 0.04 }"
    />
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const { scenes } = useScenes()
const trackRef = ref<HTMLElement | null>(null)
const currentIndex = ref(0)

const sceneAccentColors = [
  'rgba(245, 158, 11, 0.6)',   // Pet Merch — warm orange
  'rgba(239, 68, 68, 0.5)',    // Text & Memes — high contrast
  'rgba(30, 58, 138, 0.5)',    // Logo & Teams — navy
  'rgba(180, 142, 255, 0.5)',  // Photo & Art — warm gallery
  'rgba(168, 85, 247, 0.6)',   // Anime & Avatars — dream purple
  'rgba(212, 175, 55, 0.5)',   // Style Dupe — gold
]

const currentAccentColor = computed(() => {
  return sceneAccentColors[currentIndex.value] || sceneAccentColors[0]
})

const ambientStyle = computed(() => ({}))

function onScroll() {
  if (!trackRef.value) return
  const track = trackRef.value
  const cardWidth = track.children[0]?.getBoundingClientRect().width ?? 560
  const gap = 24
  const scrollPos = track.scrollLeft
  currentIndex.value = Math.round(scrollPos / (cardWidth + gap))
}

function scrollTo(index: number) {
  if (!trackRef.value) return
  const clamped = Math.max(0, Math.min(index, scenes.length - 1))
  const cardWidth = trackRef.value.children[0]?.getBoundingClientRect().width ?? 560
  const gap = 24
  trackRef.value.scrollTo({
    left: clamped * (cardWidth + gap),
    behavior: 'smooth',
  })
  currentIndex.value = clamped
}
</script>
