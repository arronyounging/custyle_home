<template>
  <!-- Overlay -->
  <Teleport to="body">
    <Transition name="overlay">
      <div v-if="open" class="fixed inset-0 bg-neutral-950/30 z-[60]" @click="$emit('close')" />
    </Transition>

    <!-- Sidebar -->
    <Transition name="sidebar">
      <div v-if="open" class="fixed top-0 left-0 bottom-0 w-[85vw] max-w-[360px] bg-white z-[70] flex flex-col overflow-y-auto">
        <!-- Header -->
        <div class="flex items-center justify-between px-6 h-14 border-b border-neutral-100">
          <span class="font-display font-bold text-lg text-purple-500">Custyle</span>
          <button class="p-2" aria-label="Close menu" @click="$emit('close')">
            <svg class="w-6 h-6 text-neutral-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Menu items -->
        <div class="flex-1 py-4">
          <!-- Create -->
          <MobileAccordion label="Create">
            <NuxtLink v-for="item in createItems" :key="item.url" :to="item.url" class="mobile-link" @click="$emit('close')">
              <span class="mr-2">{{ item.icon }}</span> {{ item.label }}
            </NuxtLink>
          </MobileAccordion>

          <!-- Products -->
          <MobileAccordion label="Products">
            <NuxtLink v-for="item in productItems" :key="item.url" :to="item.url" class="mobile-link" @click="$emit('close')">
              {{ item.label }}
            </NuxtLink>
          </MobileAccordion>

          <!-- AI Tools -->
          <MobileAccordion label="AI Tools">
            <template v-for="(group, gi) in aiToolsGroups" :key="gi">
              <div class="px-6 pt-3 pb-1 text-xs font-semibold text-neutral-400 tracking-wider uppercase">{{ group.title }}</div>
              <NuxtLink v-for="item in group.items" :key="item.url" :to="item.url" class="mobile-link" @click="$emit('close')">
                {{ item.label }}
              </NuxtLink>
            </template>
          </MobileAccordion>

          <!-- Explore -->
          <MobileAccordion label="Explore">
            <template v-for="(group, gi) in exploreGroups" :key="gi">
              <div class="px-6 pt-3 pb-1 text-xs font-semibold text-neutral-400 tracking-wider uppercase">{{ group.title }}</div>
              <NuxtLink v-for="item in group.items" :key="item.url" :to="item.url" class="mobile-link" @click="$emit('close')">
                {{ item.label }}
              </NuxtLink>
            </template>
          </MobileAccordion>

          <!-- Direct links -->
          <NuxtLink to="/pricing" class="mobile-top-link" @click="$emit('close')">Pricing</NuxtLink>
          <NuxtLink to="/blog" class="mobile-top-link" @click="$emit('close')">Blog</NuxtLink>
          <NuxtLink to="/auth/login" class="mobile-top-link" @click="$emit('close')">Sign In</NuxtLink>
        </div>

        <!-- Fixed bottom CTA -->
        <div class="p-4 border-t border-neutral-100">
          <NuxtLink to="/create" class="btn-cta w-full py-3 text-center block" @click="$emit('close')">
            ✨ Start Creating
          </NuxtLink>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
const { createItems, productItems, aiToolsGroups, exploreGroups } = useNavigation()

defineProps<{ open: boolean }>()
defineEmits(['close'])
</script>

<script lang="ts">
import { defineComponent, ref, h } from 'vue'

// MobileAccordion inline component
const MobileAccordion = defineComponent({
  props: { label: String },
  setup(props, { slots }) {
    const expanded = ref(false)
    return () =>
      h('div', { class: 'border-b border-neutral-100' }, [
        h(
          'button',
          {
            class: 'w-full flex items-center justify-between px-6 h-14 text-[15px] font-medium text-neutral-700',
            onClick: () => { expanded.value = !expanded.value },
          },
          [
            props.label,
            h('svg', {
              class: `w-5 h-5 transition-transform ${expanded.value ? 'rotate-180' : ''}`,
              fill: 'none',
              stroke: 'currentColor',
              viewBox: '0 0 24 24',
              innerHTML: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>',
            }),
          ]
        ),
        expanded.value ? h('div', { class: 'pb-3' }, slots.default?.()) : null,
      ])
  },
})
</script>

<style scoped>
.mobile-link {
  @apply block px-8 py-2.5 text-sm text-neutral-600 hover:text-purple-500 hover:bg-neutral-50;
}
.mobile-top-link {
  @apply block px-6 h-14 flex items-center text-[15px] font-medium text-neutral-700 border-b border-neutral-100;
}
.overlay-enter-active,
.overlay-leave-active {
  transition: opacity 300ms ease;
}
.overlay-enter-from,
.overlay-leave-to {
  opacity: 0;
}
.sidebar-enter-active {
  transition: transform 300ms ease-out;
}
.sidebar-leave-active {
  transition: transform 250ms ease-in;
}
.sidebar-enter-from,
.sidebar-leave-to {
  transform: translateX(-100%);
}
</style>
