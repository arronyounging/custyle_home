<template>
  <div>
    <!-- ① Hero Section (Dark) -->
    <HeroSection />

    <!-- ② Core Capabilities (Light) -->
    <CapabilitiesSection />

    <!-- ③ Category + Product Masonry Grid (Light) -->
    <ShopSection />

    <!-- ④ Scene Carousel (Light) -->
    <SceneCarousel />

    <!-- ⑤ AI Design Team (Dark) -->
    <TeamSection />

    <!-- ⑥ Testimonials (Light) - hidden if no data -->
    <TestimonialsSection />

    <!-- ⑦ Partner Logos (Light) -->
    <PartnersSection />

    <!-- ⑧ FAQ (Light) -->
    <FaqSection />

    <!-- ⑨ Final CTA (Dark) -->
    <FinalCta />

    <!-- ⑩ Footer (Dark) -->
    <FooterSection />
  </div>
</template>

<script setup lang="ts">
const { observeElements } = useScrollAnimation()

onMounted(() => {
  // Initialize scroll animations after DOM is ready
  nextTick(() => {
    observeElements()
  })
})

useHead({
  title: 'Custyle — Your Vibe, Made Real | AI Custom Merchandise',
  meta: [
    { name: 'description', content: 'Create custom merch with AI. Describe your idea, AI designs it, preview on AI models, and get real products shipped worldwide. T-shirts, hoodies, mugs & more.' },
    { property: 'og:title', content: 'Custyle — Your Vibe, Made Real' },
    { property: 'og:description', content: 'AI-powered custom merchandise. From idea to real product in minutes.' },
    { property: 'og:type', content: 'website' },
  ],
})

// Organization Schema
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Custyle',
        url: 'https://custyle.ai',
        description: 'AI-powered custom merchandise platform',
        sameAs: [
          'https://x.com/custyle',
          'https://instagram.com/custyle',
          'https://pinterest.com/custyle',
        ],
      }),
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Custyle',
        url: 'https://custyle.ai',
        potentialAction: {
          '@type': 'SearchAction',
          target: 'https://custyle.ai/create?prompt={search_term_string}',
          'query-input': 'required name=search_term_string',
        },
      }),
    },
  ],
})
</script>
