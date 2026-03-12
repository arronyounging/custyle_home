<template>
  <section class="bg-neutral-50 py-20">
    <div class="max-w-[760px] mx-auto px-6">
      <SectionHeader
        pill="❓ Got Questions?"
      >
        <template #title>
          Frequently Asked Questions
        </template>
      </SectionHeader>

      <!-- Accordion (multi-open) -->
      <div class="mt-12 divide-y divide-neutral-100">
        <div
          v-for="(item, i) in faqItems"
          :key="i"
          class="scroll-animate"
          :data-delay="(i * 0.06).toFixed(2)"
        >
          <button
            class="w-full flex items-center justify-between py-5 text-left group cursor-pointer"
            @click="toggle(i)"
          >
            <span class="text-base font-semibold text-neutral-950 group-hover:text-purple-500 transition-colors pr-8">
              {{ item.question }}
            </span>
            <svg
              class="w-5 h-5 shrink-0 transition-all duration-200"
              :class="openItems.has(i) ? 'text-purple-500 rotate-45' : 'text-neutral-400'"
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
          </button>
          <Transition name="accordion">
            <div v-show="openItems.has(i)" class="overflow-hidden">
              <p class="pb-5 text-[15px] text-neutral-600 leading-relaxed">
                {{ item.answer }}
              </p>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const { faqItems } = useFaq()
const openItems = ref<Set<number>>(new Set())

function toggle(index: number) {
  const newSet = new Set(openItems.value)
  if (newSet.has(index)) {
    newSet.delete(index)
  } else {
    newSet.add(index)
  }
  openItems.value = newSet
}

// Schema.org JSON-LD
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      }),
    },
  ],
})
</script>

<style scoped>
.accordion-enter-active,
.accordion-leave-active {
  transition: max-height 300ms ease-out, opacity 300ms ease-out;
  max-height: 200px;
}

.accordion-enter-from,
.accordion-leave-to {
  max-height: 0;
  opacity: 0;
}
</style>
