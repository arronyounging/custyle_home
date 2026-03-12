<template>
  <div class="absolute inset-0 z-0 bg-neutral-950">
    <!-- Mesh Gradient: 3 independent breathing light spots -->
    <!-- Spot A: Purple - top right -->
    <div
      class="absolute -top-[10%] -right-[5%] w-[800px] h-[800px] animate-glow-breathe"
      style="background: radial-gradient(ellipse 60% 50% at center, rgba(126,69,242,0.15) 0%, transparent 70%)"
    />
    <!-- Spot B: Deep purple - bottom left -->
    <div
      class="absolute -bottom-[15%] -left-[10%] w-[700px] h-[700px] animate-glow-breathe-slow"
      style="background: radial-gradient(ellipse 40% 60% at center, rgba(58,21,144,0.2) 0%, transparent 60%)"
    />
    <!-- Spot C: Accent (Electric Lime) - center right, very subtle -->
    <div
      class="absolute top-[15%] right-[20%] w-[600px] h-[600px] animate-glow-breathe-accent"
      style="background: radial-gradient(ellipse 50% 40% at center, rgba(203,255,0,0.03) 0%, transparent 50%)"
    />
  </div>
</template>
