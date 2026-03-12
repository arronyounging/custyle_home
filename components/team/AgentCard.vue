<template>
  <div
    class="group relative rounded-2xl p-6 pt-6 text-center transition-all duration-400 cursor-default"
    :class="[
      agent.isLeader ? '' : 'bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] hover:border-purple-500/40 hover:-translate-y-1.5',
    ]"
    style="transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1)"
  >
    <!-- Vibbi gradient border wrapper -->
    <div
      v-if="agent.isLeader"
      class="absolute inset-0 rounded-2xl p-[2px] bg-gradient-accent"
    >
      <div class="w-full h-full rounded-[14px] bg-dark-bg" />
    </div>

    <!-- Card content (relative to sit above border) -->
    <div class="relative z-10">
      <!-- Speech bubble (appears on hover) -->
      <div class="absolute -top-14 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0 transition-all duration-200 pointer-events-none z-20">
        <div class="px-3 py-1.5 rounded-xl text-[12px] font-medium text-white/90 bg-white/[0.12] border border-purple-500/30 backdrop-blur-sm">
          {{ agent.catchphrase }}
        </div>
        <!-- Bubble tail -->
        <div class="w-2 h-2 mx-auto -mt-1 rotate-45 bg-white/[0.12] border-r border-b border-purple-500/30" />
      </div>

      <!-- Avatar area -->
      <div
        class="w-full aspect-square max-w-[80%] mx-auto rounded-xl mb-3 flex items-center justify-center group-hover:animate-float"
        :style="{ background: agent.avatarBg }"
      >
        <!-- Placeholder avatar -->
        <div class="text-5xl opacity-60">
          {{ avatarEmoji }}
        </div>
      </div>

      <!-- Name -->
      <h4 class="font-display font-bold text-lg text-white">{{ agent.name }}</h4>

      <!-- Role -->
      <p class="text-[13px] font-medium text-purple-300 mt-1">{{ agent.role }}</p>

      <!-- Description -->
      <p class="text-[13px] text-white/[0.55] leading-relaxed mt-2 line-clamp-2">{{ agent.description }}</p>

      <!-- Tag -->
      <span class="inline-block mt-3 px-2.5 py-1 rounded-2xl text-[11px] font-medium text-purple-300 bg-[rgba(126,69,242,0.15)] border border-[rgba(126,69,242,0.3)]">
        {{ agent.tag }}
      </span>
    </div>

    <!-- Hover glow -->
    <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none" style="background: radial-gradient(ellipse at bottom, rgba(126,69,242,0.15), transparent 70%)" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { AgentCard as AgentCardType } from '~/composables/useAgentTeam'

const props = defineProps<{
  agent: AgentCardType
}>()

const avatarEmoji = computed(() => {
  const emojis: Record<string, string> = {
    vibbi: '🎨',
    sketchie: '✏️',
    chromie: '🌈',
    mockster: '👕',
    trybbi: '👤',
    printoo: '🖨️',
    shippi: '📦',
    remixo: '🔄',
    trendy: '🔥',
  }
  return emojis[props.agent.slug] || '🤖'
})
</script>
