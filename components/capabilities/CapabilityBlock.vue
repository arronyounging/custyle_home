<template>
  <div
    class="flex flex-col gap-8 items-center"
    :class="imageSide === 'left' ? 'lg:flex-row-reverse' : 'lg:flex-row'"
  >
    <!-- Text Column -->
    <div class="w-full lg:w-[45%]">
      <!-- Step number -->
      <div class="scroll-animate w-10 h-10 rounded-full bg-gradient-brand flex items-center justify-center mb-4">
        <span class="text-white text-lg font-bold">{{ step }}</span>
      </div>

      <!-- Title -->
      <h3 class="scroll-animate font-display font-bold text-[26px] md:text-[30px] lg:text-[36px] text-neutral-950" data-delay="0.1">
        {{ title }}
      </h3>

      <!-- Description -->
      <p class="scroll-animate text-neutral-600 text-[15px] lg:text-base leading-relaxed mt-4 max-w-[440px]" data-delay="0.2">
        {{ description }}
      </p>

      <!-- Highlights -->
      <div class="scroll-animate flex flex-wrap gap-2 mt-6" data-delay="0.3">
        <span
          v-for="(highlight, i) in highlights"
          :key="i"
          class="inline-flex items-center px-3 py-1.5 rounded-full text-[13px] font-medium bg-purple-50 border border-purple-200 text-neutral-700"
        >
          {{ highlight }}
        </span>
      </div>

      <!-- Trust tags (Block 3 only) -->
      <div v-if="trustTags?.length" class="scroll-animate flex flex-wrap gap-5 mt-5 text-[13px] text-neutral-500" data-delay="0.5">
        <span v-for="(tag, i) in trustTags" :key="i">{{ tag }}</span>
      </div>
    </div>

    <!-- Image Column -->
    <div class="w-full lg:w-[55%]">
      <div
        class="scroll-animate-card rounded-2xl shadow-[0_20px_60px_rgba(15,11,26,0.1),0_4px_16px_rgba(15,11,26,0.06)] border border-neutral-100 overflow-hidden bg-neutral-100"
        :data-delay="0.15"
      >
        <!-- Placeholder for screenshot/image -->
        <div class="aspect-[4/3] flex items-center justify-center bg-gradient-to-br from-neutral-100 to-neutral-200">
          <div class="text-center">
            <div class="text-5xl mb-3">{{ placeholderIcon }}</div>
            <p class="text-neutral-400 text-sm font-medium">{{ placeholderText }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  step: number
  title: string
  description: string
  highlights: string[]
  trustTags?: string[]
  imageSide: 'left' | 'right'
}>()

const placeholderIcon = computed(() => {
  const icons = { 1: '💬', 2: '👤', 3: '📦' }
  return icons[props.step as keyof typeof icons] || '📷'
})

const placeholderText = computed(() => {
  const texts = {
    1: 'Chat Interface Screenshot',
    2: 'AI Try-On Before / After',
    3: 'Real Product Unboxing Photo',
  }
  return texts[props.step as keyof typeof texts] || 'Screenshot Placeholder'
})
</script>
