<template>
  <div
    class="group relative w-[calc(100vw-48px)] sm:w-[480px] lg:w-[560px] h-[360px] sm:h-[380px] lg:h-[420px] rounded-[20px] overflow-hidden shadow-[0_8px_30px_rgba(15,11,26,0.08)] hover:shadow-[0_16px_50px_rgba(15,11,26,0.14)] hover:-translate-y-1.5 transition-all duration-400 cursor-pointer"
  >
    <!-- Background image placeholder -->
    <div
      class="absolute inset-0 bg-gradient-to-br group-hover:scale-105 transition-transform duration-600"
      :class="scene.bgColor"
    >
      <div class="absolute inset-0 flex items-center justify-center text-6xl opacity-30">
        {{ scene.emoji }}
      </div>
    </div>

    <!-- Gradient overlay for text readability -->
    <div class="absolute inset-0" style="background: linear-gradient(90deg, rgba(15,11,26,0.75) 0%, rgba(15,11,26,0.4) 55%, transparent 100%)" />

    <!-- Text content -->
    <div class="absolute bottom-8 left-8 right-[50%]">
      <span class="text-[13px] font-semibold text-white/70 tracking-wider uppercase">
        {{ scene.emoji }} {{ scene.name }}
      </span>
      <h3 class="font-display font-bold text-2xl lg:text-[28px] text-white mt-2 leading-tight">
        {{ scene.title }}
      </h3>
      <p class="text-sm text-white/80 mt-2 line-clamp-3 leading-relaxed">
        {{ scene.description }}
      </p>
      <NuxtLink
        :to="scene.url"
        class="inline-block mt-4 px-4 py-2 rounded-full text-[13px] font-semibold bg-white text-purple-500 hover:bg-purple-50 hover:text-purple-600 transition-colors"
      >
        {{ scene.cta }}
      </NuxtLink>
    </div>

    <!-- Product thumbnails -->
    <div class="absolute bottom-6 right-6 flex -space-x-2">
      <div
        v-for="n in 3"
        :key="n"
        class="w-12 h-12 lg:w-14 lg:h-14 rounded-xl bg-white/90 border-2 border-white shadow-[0_2px_8px_rgba(0,0,0,0.2)] flex items-center justify-center text-lg group-hover:-translate-y-1 transition-transform duration-200"
        :style="{ transitionDelay: `${n * 50}ms` }"
      >
        {{ ['👕', '☕', '📱'][n - 1] }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { SceneCard as SceneCardType } from '~/composables/useScenes'

defineProps<{
  scene: SceneCardType
}>()
</script>
