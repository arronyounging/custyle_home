<template>
  <div ref="containerRef" class="absolute inset-0 z-[1]">
    <div
      v-for="(product, index) in products"
      :key="index"
      :ref="el => { if (el) productRefs[index] = el as HTMLElement }"
      class="absolute will-change-transform"
      :style="{
        left: product.left,
        top: product.top,
        width: product.size + 'px',
        height: product.size + 'px',
        opacity: product.opacity,
        transform: `rotate(${product.rotate}deg)`,
      }"
    >
      <div
        class="w-full h-full rounded-xl shadow-[0_8px_32px_rgba(15,11,26,0.4),0_2px_8px_rgba(126,69,242,0.1)] border border-[rgba(126,69,242,0.15)] overflow-hidden"
        :style="{ backgroundColor: product.color }"
      >
        <div class="w-full h-full flex items-center justify-center text-white/40 text-xs font-medium">
          {{ product.label }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const containerRef = ref<HTMLElement | null>(null)
const productRefs = ref<HTMLElement[]>([])
let gsapInstance: any = null

const products = [
  { left: '2%', top: '5%', size: 180, rotate: -6, opacity: 0.9, color: '#1E1A2E', label: 'T-Shirt' },
  { left: '12%', top: '55%', size: 130, rotate: 4, opacity: 0.75, color: '#13101E', label: 'Art Print' },
  { left: '5%', top: '72%', size: 150, rotate: -3, opacity: 0.85, color: '#1E1A2E', label: 'Mug' },
  { left: '18%', top: '25%', size: 160, rotate: 5, opacity: 0.8, color: '#13101E', label: 'Hoodie' },
  { left: '8%', top: '42%', size: 100, rotate: -8, opacity: 0.65, color: '#1E1A2E', label: 'Sticker' },
  { left: '22%', top: '68%', size: 140, rotate: 3, opacity: 0.7, color: '#13101E', label: 'Tote' },
  { left: '15%', top: '85%', size: 120, rotate: -4, opacity: 0.7, color: '#1E1A2E', label: 'Case' },
  { left: '75%', top: '3%', size: 160, rotate: 5, opacity: 0.85, color: '#13101E', label: 'T-Shirt' },
  { left: '85%', top: '20%', size: 120, rotate: -5, opacity: 0.75, color: '#1E1A2E', label: 'Mug' },
  { left: '82%', top: '50%', size: 170, rotate: 3, opacity: 0.8, color: '#13101E', label: 'Poster' },
  { left: '90%', top: '70%', size: 110, rotate: -7, opacity: 0.7, color: '#1E1A2E', label: 'Case' },
  { left: '72%', top: '75%', size: 150, rotate: 4, opacity: 0.75, color: '#13101E', label: 'Hoodie' },
  { left: '88%', top: '85%', size: 130, rotate: -3, opacity: 0.65, color: '#1E1A2E', label: 'T-Shirt' },
  { left: '78%', top: '38%', size: 100, rotate: 6, opacity: 0.6, color: '#13101E', label: 'Tote' },
  { left: '65%', top: '8%', size: 110, rotate: -5, opacity: 0.6, color: '#1E1A2E', label: 'Print' },
  { left: '25%', top: '90%', size: 90, rotate: 7, opacity: 0.55, color: '#13101E', label: 'Sticker' },
]

async function initGSAP() {
  try {
    const gsap = (await import('gsap')).default
    gsapInstance = gsap

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    productRefs.value.forEach((el) => {
      if (!el) return
      const dur = Math.random() * 6 + 6
      gsap.to(el, {
        x: `+=${Math.random() * 30 - 15}`,
        y: `+=${Math.random() * 40 - 20}`,
        rotation: `+=${Math.random() * 6 - 3}`,
        duration: dur,
        delay: Math.random() * 3,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })
    })
  } catch {
    // GSAP not available, static fallback
  }
}

onMounted(() => {
  initGSAP()
})

onUnmounted(() => {
  if (gsapInstance) {
    gsapInstance.killTweensOf(productRefs.value)
  }
})
</script>
