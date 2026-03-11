<template>
  <div class="text-center mb-12" :class="dark ? 'text-white' : ''">
    <span v-if="pill" class="scroll-animate inline-block mb-4" :class="dark ? 'pill-tag-dark' : 'pill-tag'">
      {{ pill }}
    </span>
    <h2
      class="scroll-animate font-display font-bold text-5xl md:text-[40px] sm:text-[32px] leading-tight"
      :class="dark ? 'text-white' : 'text-neutral-950'"
      data-delay="0.1"
    >
      <slot name="title">
        <span v-html="title" />
      </slot>
    </h2>
    <p
      v-if="subtitle"
      class="scroll-animate mt-3 text-lg mx-auto"
      :class="dark ? 'text-white/60' : 'text-neutral-500'"
      :style="{ maxWidth: subtitleMaxWidth }"
      data-delay="0.2"
    >
      {{ subtitle }}
    </p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  pill?: string
  title?: string
  subtitle?: string
  dark?: boolean
  subtitleMaxWidth?: string
}>()
</script>
