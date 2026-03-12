<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="scrolled ? 'bg-white/[0.88] backdrop-blur-[12px] border-b border-neutral-200' : 'bg-white border-b border-neutral-200'"
  >
    <nav class="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between" role="navigation" aria-label="Main navigation">
      <!-- Logo -->
      <NuxtLink to="/" class="flex items-center gap-2 shrink-0">
        <span class="font-display font-bold text-xl text-purple-500">Custyle</span>
      </NuxtLink>

      <!-- Desktop Navigation -->
      <div class="hidden lg:flex items-center gap-8 flex-1 justify-center">
        <!-- Create -->
        <div class="relative" @mouseenter="openDropdown('create')" @mouseleave="scheduleClose('create')">
          <button class="nav-link" :class="{ 'nav-link-active': activeDropdown === 'create' }">
            Create
            <svg class="w-4 h-4 ml-1 transition-transform" :class="{ 'rotate-180': activeDropdown === 'create' }" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd"/></svg>
          </button>
          <NavDropdown v-show="activeDropdown === 'create'" type="create" />
        </div>

        <!-- Products -->
        <div class="relative" @mouseenter="openDropdown('products')" @mouseleave="scheduleClose('products')">
          <button class="nav-link" :class="{ 'nav-link-active': activeDropdown === 'products' }">
            Products
            <svg class="w-4 h-4 ml-1 transition-transform" :class="{ 'rotate-180': activeDropdown === 'products' }" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd"/></svg>
          </button>
          <NavDropdown v-show="activeDropdown === 'products'" type="products" />
        </div>

        <!-- AI Tools -->
        <div class="relative" @mouseenter="openDropdown('ai-tools')" @mouseleave="scheduleClose('ai-tools')">
          <button class="nav-link" :class="{ 'nav-link-active': activeDropdown === 'ai-tools' }">
            AI Tools
            <svg class="w-4 h-4 ml-1 transition-transform" :class="{ 'rotate-180': activeDropdown === 'ai-tools' }" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd"/></svg>
          </button>
          <NavMegaMenu v-show="activeDropdown === 'ai-tools'" />
        </div>

        <!-- Explore -->
        <div class="relative" @mouseenter="openDropdown('explore')" @mouseleave="scheduleClose('explore')">
          <button class="nav-link" :class="{ 'nav-link-active': activeDropdown === 'explore' }">
            Explore
            <svg class="w-4 h-4 ml-1 transition-transform" :class="{ 'rotate-180': activeDropdown === 'explore' }" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd"/></svg>
          </button>
          <NavDropdown v-show="activeDropdown === 'explore'" type="explore" />
        </div>

        <!-- Pricing -->
        <NuxtLink to="/pricing" class="nav-link">Pricing</NuxtLink>
      </div>

      <!-- Right side -->
      <div class="hidden lg:flex items-center gap-6">
        <NuxtLink to="/blog" class="nav-link">Blog</NuxtLink>
        <NuxtLink to="/auth/login" class="nav-link">Sign In</NuxtLink>
        <NuxtLink to="/create" class="btn-cta px-6 py-2.5 text-sm font-bold rounded-md">
          ✨ Start Creating
        </NuxtLink>
      </div>

      <!-- Mobile Hamburger -->
      <button class="lg:hidden p-2" aria-label="Open menu" @click="mobileOpen = true">
        <svg class="w-6 h-6 text-neutral-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </nav>

    <!-- Scroll Progress Line -->
    <div class="absolute bottom-0 left-0 h-[2px] bg-accent transition-none" :style="{ width: scrollProgress + '%' }" />

    <!-- Mobile Sidebar -->
    <NavMobile :open="mobileOpen" @close="mobileOpen = false" />
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const scrolled = ref(false)
const scrollProgress = ref(0)
const activeDropdown = ref<string | null>(null)
const mobileOpen = ref(false)
let closeTimer: ReturnType<typeof setTimeout> | null = null

function openDropdown(name: string) {
  if (closeTimer) {
    clearTimeout(closeTimer)
    closeTimer = null
  }
  activeDropdown.value = name
}

function scheduleClose(_name: string) {
  closeTimer = setTimeout(() => {
    activeDropdown.value = null
  }, 300)
}

function handleScroll() {
  scrolled.value = window.scrollY > 10
  // Calculate scroll progress
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  scrollProgress.value = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.nav-link {
  @apply flex items-center text-[15px] font-medium text-neutral-700 hover:text-purple-500 transition-colors duration-150 cursor-pointer;
}
.nav-link-active {
  @apply text-purple-500;
  box-shadow: inset 0 -2px 0 0 currentColor;
}
</style>
