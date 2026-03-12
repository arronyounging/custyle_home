<template>
  <NuxtLink v-if="to" :to="to" :class="buttonClasses">
    <slot />
  </NuxtLink>
  <button v-else :class="buttonClasses" :disabled="disabled" @click="$emit('click')">
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  variant?: 'primary' | 'secondary' | 'secondary-dark' | 'white'
  to?: string
  disabled?: boolean
  fullWidth?: boolean
  size?: 'sm' | 'md' | 'lg'
}>()

defineEmits(['click'])

const buttonClasses = computed(() => {
  const base = 'inline-flex items-center justify-center font-bold rounded-md transition-all duration-200 ease-out cursor-pointer'
  const sizes = {
    sm: 'px-5 py-2 text-sm',
    md: 'px-7 py-3 text-[15px]',
    lg: 'px-8 py-3.5 text-base',
  }
  const variants = {
    primary: 'btn-cta',
    secondary: 'btn-secondary',
    'secondary-dark': 'btn-secondary-dark',
    white: 'bg-white text-purple-500 hover:bg-purple-50 hover:text-purple-600',
  }
  const size = sizes[props.size || 'md']
  const variant = variants[props.variant || 'primary']
  const width = props.fullWidth ? 'w-full' : ''
  const disabled = props.disabled ? 'opacity-40 cursor-not-allowed' : ''
  return `${base} ${size} ${variant} ${width} ${disabled}`
})
</script>
