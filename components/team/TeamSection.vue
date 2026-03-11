<template>
  <section class="relative" style="background: linear-gradient(180deg, #F8F7FB 0%, #1C1529 8%, #1C1529 92%, #F8F7FB 100%)">
    <div class="max-w-[1080px] mx-auto px-6 py-24">
      <!-- Section Header -->
      <SectionHeader
        pill="🤖 Powered by AI Agents"
        subtitle="Not one AI — a whole team. Each agent specializes in a different part of bringing your idea to life."
        subtitle-max-width="600px"
        :dark="true"
      >
        <template #title>
          Meet Your <span class="text-purple-300">AI</span> Design Team
        </template>
      </SectionHeader>

      <!-- Agent Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
        <AgentCard
          v-for="(agent, i) in agents"
          :key="agent.id"
          :agent="agent"
          class="scroll-animate-card"
          :data-delay="(i * 0.08).toFixed(2)"
        />
      </div>
    </div>

    <!-- Background glow decorations -->
    <div class="absolute top-1/4 left-0 w-[300px] h-[300px] pointer-events-none" style="background: radial-gradient(circle 300px, rgba(123,60,253,0.08) 0%, transparent 70%)" />
    <div class="absolute bottom-1/4 right-0 w-[250px] h-[250px] pointer-events-none" style="background: radial-gradient(circle 250px, rgba(255,45,120,0.06) 0%, transparent 70%)" />
  </section>
</template>

<script setup lang="ts">
const { agents } = useAgentTeam()
</script>
