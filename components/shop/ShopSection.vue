<template>
  <section class="bg-dark-bg py-20 relative">
    <div class="max-w-[1200px] mx-auto px-6">
      <!-- Section Header (Dark) -->
      <SectionHeader
        pill="🔥 What's Trending"
        subtitle="Real designs by real creators."
        subtitle-max-width="560px"
        dark
      >
        <template #title>
          Made with <span class="text-accent">Custyle</span>
        </template>
      </SectionHeader>

      <!-- Live Counter -->
      <div class="scroll-animate text-center -mt-6 mb-10" data-delay="0.2">
        <p class="text-sm text-[rgba(203,255,0,0.6)]">
          ⚡ <span ref="designCountRef">1,247</span> designs today · 🌍 89 countries · ⏱️ Avg 32s
        </p>
      </div>

      <!-- Category Tabs (Dark) -->
      <CategoryTabs
        :categories="categories"
        :active-category="activeCategory"
        dark
        @select="selectCategory"
      />

      <!-- Masonry Grid -->
      <div class="mt-10 columns-2 md:columns-3 lg:columns-4 gap-4 md:gap-5">
        <ProductCard
          v-for="(product, i) in displayedProducts"
          :key="product.id"
          :product="product"
          :style="{ animationDelay: `${i * 0.06}s` }"
          class="mb-4 md:mb-5 break-inside-avoid scroll-animate-card"
        />
      </div>

      <!-- Load More -->
      <div class="text-center mt-10">
        <button
          v-if="hasMore"
          class="btn-secondary-dark px-8 py-3 text-sm rounded-md"
          :disabled="loading"
          @click="loadMore"
        >
          {{ loading ? 'Loading...' : 'Load More Designs' }}
        </button>
        <p v-else class="text-white/30 text-sm">That's all for now!</p>
      </div>

      <!-- Bottom CTAs -->
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mt-16">
        <CTAButton to="/create">✨ Start Your Own Design</CTAButton>
        <CTAButton to="/products" variant="secondary-dark">Browse All Products →</CTAButton>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const { categories, mockProducts } = useProducts()
const activeCategory = ref<string>('all')
const visibleCount = ref(8)
const loading = ref(false)

function selectCategory(slug: string) {
  activeCategory.value = slug
  visibleCount.value = 8
}

const filteredProducts = computed(() => {
  if (activeCategory.value === 'all') return mockProducts
  return mockProducts.filter(p => p.category === activeCategory.value)
})

const displayedProducts = computed(() => {
  return filteredProducts.value.slice(0, visibleCount.value)
})

const hasMore = computed(() => {
  return visibleCount.value < filteredProducts.value.length
})

function loadMore() {
  loading.value = true
  setTimeout(() => {
    visibleCount.value += 8
    loading.value = false
  }, 500)
}
</script>
