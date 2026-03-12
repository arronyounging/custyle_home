<template>
  <div class="svg-wave" :class="[direction === 'up' ? 'rotate-180' : '']">
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      class="w-full h-[60px] lg:h-[120px] block"
      :fill="fillColor"
    >
      <path d="M0,120 C320,20 640,100 960,40 C1280,80 1440,10 1440,10 L1440,120 Z" />
    </svg>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  fillColor: string
  direction?: 'down' | 'up'
}>()
</script>

<style scoped>
.svg-wave {
  line-height: 0;
  margin: 0;
  padding: 0;
}
</style>
