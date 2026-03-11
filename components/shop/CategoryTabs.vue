<template>
  <div class="relative scroll-animate" data-delay="0.1">
    <div class="flex gap-3 overflow-x-auto scrollbar-hide justify-center pb-2 snap-x snap-mandatory">
      <button
        v-for="cat in categories"
        :key="cat.slug"
        class="flex items-center gap-2.5 px-5 py-2 rounded-full border-[1.5px] whitespace-nowrap snap-start transition-all duration-200 text-sm font-medium shrink-0"
        :class="activeCategory === cat.slug
          ? cat.slug === 'all'
            ? 'bg-gradient-brand text-white border-transparent shadow-[0_2px_8px_rgba(123,60,253,0.12)]'
            : 'bg-purple-50 border-purple-500 text-purple-500 shadow-[0_2px_8px_rgba(123,60,253,0.12)]'
          : 'bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-50 hover:border-purple-300'
        "
        @click="$emit('select', cat.slug)"
      >
        <!-- Thumbnail placeholder or emoji -->
        <span v-if="cat.emoji" class="text-lg">{{ cat.emoji }}</span>
        <div v-else class="w-8 h-8 rounded-[10px] bg-neutral-100 shrink-0" />
        <span>{{ cat.label }}</span>
      </button>
    </div>
    <!-- Scroll fade indicator for mobile -->
    <div class="absolute right-0 top-0 bottom-2 w-10 bg-gradient-to-l from-neutral-50 to-transparent pointer-events-none lg:hidden" />
  </div>
</template>

<script setup lang="ts">
import type { CategoryTab } from '~/composables/useProducts'

defineProps<{
  categories: CategoryTab[]
  activeCategory: string
}>()

defineEmits(['select'])
</script>
