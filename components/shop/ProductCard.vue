<template>
  <div class="group bg-white rounded-xl shadow-card-dark hover:shadow-card-dark-hover hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-pointer">
    <!-- Image area -->
    <div class="relative overflow-hidden">
      <!-- Placeholder image -->
      <div
        class="w-full bg-gradient-to-br from-neutral-100 to-neutral-200 group-hover:scale-[1.03] transition-transform duration-300"
        :style="{ aspectRatio: `${product.imageWidth}/${product.imageHeight}` }"
      >
        <div class="w-full h-full flex items-center justify-center text-neutral-300">
          <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.41a2.25 2.25 0 013.182 0l2.909 2.91M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
          </svg>
        </div>
      </div>

      <!-- Category label -->
      <span class="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[11px] font-semibold text-white bg-purple-500/85">
        {{ categoryLabel }}
      </span>

      <!-- Speed Badge -->
      <span v-if="product.creationTimeSeconds" class="absolute bottom-3 left-3 px-2 py-0.5 rounded text-[11px] font-medium text-white bg-black/50 backdrop-blur-sm">
        ⚡ {{ product.creationTimeSeconds }}s
      </span>

      <!-- Remix button -->
      <NuxtLink
        :to="`/create?remix=${product.designId}&source=shop-remix`"
        class="absolute bottom-3 right-3 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white text-purple-500 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 hover:bg-purple-50"
        @click.stop
      >
        ✨ Remix
      </NuxtLink>
    </div>

    <!-- Info area -->
    <div class="p-4">
      <h4 class="text-[15px] font-semibold text-neutral-950 line-clamp-2">{{ product.name }}</h4>
      <p class="text-[13px] text-purple-500 mt-1 hover:underline">@{{ product.creatorUsername }}</p>
      <div class="flex items-center justify-between mt-2">
        <p class="text-sm">
          <span class="text-neutral-500 font-normal">From </span>
          <span class="font-bold text-neutral-950">${{ product.priceFrom.toFixed(2) }}</span>
        </p>
        <span v-if="product.isAiGenerated" class="text-xs text-neutral-400">✨ Made with AI</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ProductCard as ProductCardType } from '~/composables/useProducts'

const props = defineProps<{
  product: ProductCardType
}>()

const categoryLabel = computed(() => {
  const labels: Record<string, string> = {
    't-shirts': 'T-Shirts',
    'hoodies': 'Hoodies',
    'mugs': 'Mugs',
    'phone-cases': 'Phone Cases',
    'tote-bags': 'Tote Bags',
    'art-prints': 'Art Prints',
    'stickers': 'Stickers',
    'greeting-cards': 'Cards',
  }
  return labels[props.product.category] || props.product.category
})
</script>
