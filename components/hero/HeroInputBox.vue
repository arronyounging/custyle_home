<template>
  <div class="w-[90vw] max-w-[640px] bg-white rounded-2xl shadow-hero-input focus-within:shadow-hero-input-focus transition-shadow duration-300">
    <!-- Input area -->
    <div class="p-4 pb-2">
      <textarea
        ref="textareaRef"
        v-model="inputText"
        placeholder="Describe your style idea..."
        class="w-full resize-none text-neutral-700 placeholder:text-neutral-500 text-[15px] leading-relaxed outline-none bg-transparent min-h-[48px] max-h-[120px]"
        rows="1"
        @input="autoGrow"
        @keydown.enter.exact.prevent="handleSubmit"
      />
    </div>

    <!-- Bottom toolbar -->
    <div class="flex items-center justify-between px-4 pb-3">
      <!-- Category icons -->
      <div class="flex items-center gap-2">
        <button
          v-for="cat in productCategories"
          :key="cat.slug"
          class="flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium transition-colors duration-150"
          :class="selectedCategory === cat.slug
            ? 'text-purple-500'
            : 'text-neutral-300 hover:text-neutral-500'"
          @click="selectedCategory = cat.slug"
        >
          <span class="text-base">{{ cat.icon }}</span>
          <span class="hidden sm:inline">{{ cat.label }}</span>
          <span v-if="selectedCategory === cat.slug" class="w-1 h-1 rounded-full bg-purple-500 mt-0.5" />
        </button>
      </div>

      <!-- Send button — Electric Lime -->
      <button
        class="w-9 h-9 rounded-full bg-accent flex items-center justify-center transition-all duration-200 shrink-0"
        :class="inputText.trim() ? 'opacity-100 hover:scale-105 hover:bg-accent-hover cursor-pointer' : 'opacity-40 cursor-not-allowed'"
        :disabled="!inputText.trim()"
        @click="handleSubmit"
      >
        <svg class="w-[18px] h-[18px] text-neutral-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const inputText = ref('')
const selectedCategory = ref('t-shirt')
const textareaRef = ref<HTMLTextAreaElement | null>(null)

const productCategories = [
  { slug: 't-shirt', icon: '👕', label: 'T-shirt' },
  { slug: 'art-print', icon: '🎨', label: 'Art Print' },
  { slug: 'pet', icon: '🐾', label: 'Pet' },
]

function autoGrow() {
  const el = textareaRef.value
  if (!el) return
  el.style.height = 'auto'
  el.style.height = Math.min(el.scrollHeight, 120) + 'px'
}

function handleSubmit() {
  if (!inputText.value.trim()) return
  const params = new URLSearchParams({
    prompt: inputText.value.trim(),
    product: selectedCategory.value,
    source: 'hero',
  })
  navigateTo(`/create?${params.toString()}`)
}
</script>
