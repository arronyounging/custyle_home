<template>
  <Teleport to="body">
    <div
      v-show="visible"
      class="fixed bottom-6 right-6 z-50 transition-all duration-300"
      :class="visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
    >
      <!-- Expanded mini chat -->
      <Transition name="chat">
        <div v-if="expanded" class="mb-3 w-[240px] bg-white rounded-2xl shadow-[0_8px_40px_rgba(15,11,26,0.15)] overflow-hidden">
          <!-- Header -->
          <div class="px-4 py-3 bg-gradient-brand flex items-center gap-2">
            <div class="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-sm">🎨</div>
            <span class="text-white text-sm font-semibold">Vibbi</span>
            <button class="ml-auto text-white/60 hover:text-white text-sm" @click="expanded = false">&times;</button>
          </div>

          <!-- Message -->
          <div class="px-4 py-3">
            <p class="text-[13px] text-neutral-600 leading-relaxed">
              Hey! Describe your merch idea and I'll make it real. ✨
            </p>
          </div>

          <!-- Mini input -->
          <div class="px-3 pb-3">
            <div class="flex items-center gap-2">
              <input
                v-model="inputText"
                type="text"
                placeholder="Your idea..."
                class="flex-1 px-3 py-2 text-[13px] text-neutral-700 placeholder:text-neutral-400 border border-neutral-200 rounded-lg outline-none focus:border-purple-500 transition-colors"
                @keydown.enter="handleSubmit"
              />
              <button
                class="w-8 h-8 rounded-full bg-accent flex items-center justify-center shrink-0 transition-all duration-200"
                :class="inputText.trim() ? 'opacity-100 hover:scale-105 hover:bg-accent-hover cursor-pointer' : 'opacity-40 cursor-not-allowed'"
                :disabled="!inputText.trim()"
                @click="handleSubmit"
              >
                <svg class="w-4 h-4 text-neutral-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </Transition>

      <!-- Floating button -->
      <button
        class="w-14 h-14 rounded-full bg-gradient-brand shadow-[0_4px_20px_rgba(0,0,0,0.2)] flex items-center justify-center text-2xl cursor-pointer transition-all duration-200 hover:scale-105 animate-pulse-slow"
        aria-label="Chat with Vibbi"
        @click="expanded = !expanded"
      >
        🎨
      </button>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const expanded = ref(false)
const visible = ref(false)
const inputText = ref('')

function handleScroll() {
  // Show Vibbi after scrolling past the hero section (~100vh)
  visible.value = window.scrollY > window.innerHeight * 0.8
}

function handleSubmit() {
  if (!inputText.value.trim()) return
  navigateTo(`/create?prompt=${encodeURIComponent(inputText.value.trim())}&source=vibbi-float`)
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.chat-enter-active,
.chat-leave-active {
  transition: opacity 200ms ease-out, transform 200ms ease-out;
}
.chat-enter-from,
.chat-leave-to {
  opacity: 0;
  transform: translateY(8px) scale(0.95);
}
</style>
