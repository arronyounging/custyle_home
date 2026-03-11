<template>
  <div class="absolute inset-0 z-[3] flex flex-col items-center justify-center px-6">
    <!-- Pill tag -->
    <span class="pill-tag-dark backdrop-blur-sm mb-6 animate-fade-in" style="animation-delay: 0.2s">
      ✨ The World's First AI MerchAgent
    </span>

    <!-- Main title -->
    <h1
      class="font-display font-bold text-white text-center leading-tight animate-fade-in-up"
      style="animation-delay: 0.4s; letter-spacing: -0.02em"
    >
      <span class="block text-[40px] md:text-[56px] lg:text-[72px]">
        Your Vibe, <span class="text-gradient-accent">Made Real</span>
      </span>
    </h1>

    <!-- Subtitle -->
    <p class="text-white/60 text-base md:text-lg text-center max-w-[520px] mt-4 animate-fade-in-up" style="animation-delay: 0.6s">
      Describe your idea → AI designs it → Get it shipped worldwide
    </p>

    <!-- Input box -->
    <HeroInputBox class="mt-8 animate-fade-in-up" style="animation-delay: 0.8s" />

    <!-- Scene pills -->
    <div class="flex flex-wrap justify-center gap-2 mt-6 max-w-[640px]">
      <NuxtLink
        v-for="(scene, i) in scenes"
        :key="scene.slug"
        :to="scene.url"
        class="scene-pill animate-fade-in-up"
        :style="{ animationDelay: `${1.0 + i * 0.08}s` }"
      >
        {{ scene.emoji }} {{ scene.name }}
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
const { scenes } = useScenes()
</script>

<style scoped>
.scene-pill {
  @apply px-4 py-2 rounded-full text-[13px] font-medium text-white/70 backdrop-blur-sm
         border border-white/15 cursor-pointer transition-all duration-200;
  background: rgba(255, 255, 255, 0.08);
}
.scene-pill:hover {
  background: rgba(123, 60, 253, 0.2);
  border-color: rgba(123, 60, 253, 0.4);
  @apply text-white -translate-y-0.5;
}

.animate-fade-in {
  animation: fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  opacity: 0;
}

.animate-fade-in-up {
  animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  opacity: 0;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
