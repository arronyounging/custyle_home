<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="shrink-0"
  >
    <!-- All / Sparkles -->
    <template v-if="category === 'all'">
      <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z" />
      <path d="M18 14l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z" />
      <path d="M5 17l.5 1.5L7 19l-1.5.5L5 21l-.5-1.5L3 19l1.5-.5L5 17z" />
    </template>

    <!-- T-Shirts -->
    <template v-else-if="category === 't-shirts'">
      <path d="M8 2l-5 4 2 3 3-2v15h8V7l3 2 2-3-5-4" />
      <path d="M10 2a2 2 0 0 0 4 0" />
    </template>

    <!-- Hoodies -->
    <template v-else-if="category === 'hoodies'">
      <path d="M8 2l-5 4.5 2 2.5 3-2v13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V7l3 2 2-2.5L16 2" />
      <path d="M8 2c0 2.2 1.8 4 4 4s4-1.8 4-4" />
      <path d="M10 14h4" />
      <path d="M9 11c0 1.7 1.3 3 3 3s3-1.3 3-3" />
    </template>

    <!-- Sweatshirts -->
    <template v-else-if="category === 'sweatshirts'">
      <path d="M8 2l-5 4 2 3 3-2v13h8V7l3 2 2-3-5-4" />
      <path d="M10 2a2 2 0 0 0 4 0" />
      <path d="M10 13h4" />
    </template>

    <!-- Long Sleeve Tees -->
    <template v-else-if="category === 'long-sleeve-tees'">
      <path d="M8 2l-5 4-1 6h4l1-4v12h10V8l1 4h4l-1-6-5-4" />
      <path d="M10 2a2 2 0 0 0 4 0" />
    </template>

    <!-- Tank Tops -->
    <template v-else-if="category === 'tank-tops'">
      <path d="M9 2l-1 3v15h8V5l-1-3" />
      <path d="M9 2c0 1.7 1.3 3 3 3s3-1.3 3-3" />
      <path d="M8 5l-1 3" />
      <path d="M16 5l1 3" />
    </template>

    <!-- Crop Tops -->
    <template v-else-if="category === 'crop-tops'">
      <path d="M8 2l-5 4 2 3 3-2v5h8V7l3 2 2-3-5-4" />
      <path d="M10 2a2 2 0 0 0 4 0" />
      <path d="M6 14h12" stroke-dasharray="2 2" />
    </template>

    <!-- Shorts -->
    <template v-else-if="category === 'shorts'">
      <path d="M5 4h14a1 1 0 0 1 1 1v2l-3 8h-4l-1-4-1 4H7L4 7V5a1 1 0 0 1 1-1z" />
      <path d="M9 4v3" />
      <path d="M15 4v3" />
      <path d="M5 7h14" />
    </template>

    <!-- Sweatpants -->
    <template v-else-if="category === 'sweatpants'">
      <path d="M6 3h12a1 1 0 0 1 1 1v3l-2 14h-4l-1-10-1 10H7L5 7V4a1 1 0 0 1 1-1z" />
      <path d="M9 3v3" />
      <path d="M15 3v3" />
      <path d="M5 7h14" />
    </template>

    <!-- Tote Bags -->
    <template v-else-if="category === 'tote-bags'">
      <path d="M5 8h14v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8z" />
      <path d="M8 8V5a4 4 0 0 1 8 0v3" />
    </template>

    <!-- Hats -->
    <template v-else-if="category === 'hats'">
      <path d="M4 16h16" />
      <path d="M4 16c0-5 3.6-9 8-9s8 4 8 9" />
      <path d="M4 16c-1 0-2 .5-2 1.5S2.5 19 4 19h16c1.5 0 2-.5 2-1.5S21 16 20 16" />
      <path d="M12 7V5" />
      <circle cx="12" cy="4.5" r="0.5" fill="currentColor" stroke="none" />
    </template>

    <!-- Phone Cases -->
    <template v-else-if="category === 'phone-cases'">
      <rect x="6" y="2" width="12" height="20" rx="3" />
      <path d="M10 5h4" />
      <circle cx="12" cy="18" r="1" />
    </template>

    <!-- Mouse Pads -->
    <template v-else-if="category === 'mouse-pads'">
      <rect x="2" y="6" width="20" height="14" rx="3" />
      <path d="M14 4v3a2 2 0 0 1-4 0V4a2 2 0 0 1 4 0z" />
      <path d="M12 7v3" />
    </template>

    <!-- Mugs -->
    <template v-else-if="category === 'mugs'">
      <path d="M5 6h11v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6z" />
      <path d="M16 8h1.5a2.5 2.5 0 0 1 0 5H16" />
      <path d="M5 20h11" />
    </template>

    <!-- Tumblers -->
    <template v-else-if="category === 'tumblers'">
      <path d="M8 2h8l-1 18a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2L8 2z" />
      <path d="M7.5 2h9" />
      <path d="M9 8h6" />
      <path d="M8.5 5h7" />
    </template>

    <!-- Wall Art -->
    <template v-else-if="category === 'wall-art'">
      <rect x="3" y="3" width="18" height="18" rx="1" />
      <rect x="5" y="5" width="14" height="14" rx="0.5" />
      <path d="M5 15l4-4 3 3 2-2 5 5" />
      <circle cx="15" cy="9" r="1.5" />
    </template>

    <!-- Candles -->
    <template v-else-if="category === 'candles'">
      <path d="M8 9h8v11a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V9z" />
      <path d="M10 9V7h4v2" />
      <path d="M12 3c-1 0-1.5 1-1.5 2s.67 2 1.5 2 1.5-1 1.5-2S13 3 12 3z" fill="currentColor" stroke="none" />
    </template>

    <!-- Jigsaw Puzzles -->
    <template v-else-if="category === 'jigsaw-puzzles'">
      <path d="M4 7h3a2 2 0 0 0 0-4h0a2 2 0 0 0 0 4h3v3a2 2 0 0 0 4 0v0a2 2 0 0 0-4 0v3h-3a2 2 0 0 1 0 4h0a2 2 0 0 1 0-4H4V7z" />
      <path d="M20 17h-3a2 2 0 0 1 0 4h0a2 2 0 0 1 0-4h-3v-3a2 2 0 0 1-4 0v0a2 2 0 0 1 4 0v-3h3a2 2 0 0 0 0-4h0a2 2 0 0 0 0 4h3v3z" />
    </template>

    <!-- Playing Cards -->
    <template v-else-if="category === 'playing-cards'">
      <rect x="5" y="3" width="11" height="16" rx="1.5" />
      <rect x="8" y="5" width="11" height="16" rx="1.5" />
      <path d="M13.5 11l1 2.5 1-2.5" />
      <path d="M13.5 15a1 1 0 1 0 2 0 1 1 0 1 0-2 0" fill="currentColor" stroke="none" />
      <path d="M13.5 9.5a1 1 0 1 0 2 0 1 1 0 1 0-2 0" fill="currentColor" stroke="none" />
    </template>

    <!-- Fallback: generic box -->
    <template v-else>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M9 9h6M9 12h6M9 15h4" />
    </template>
  </svg>
</template>

<script setup lang="ts">
defineProps<{
  category: string
  size?: number | string
}>()
</script>

<script lang="ts">
export default {
  name: 'CategoryIcon',
  inheritAttrs: true,
}
</script>
