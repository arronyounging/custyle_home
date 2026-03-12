<template>
  <div>
    <!-- ① Hero Section (Dark) -->
    <HeroSection />

    <!-- SVG Wave: Dark → Light -->
    <SvgWave fill-color="#F8F7FB" class="-mt-1 bg-neutral-950" />

    <!-- ② Core Capabilities (Light) -->
    <CapabilitiesSection />

    <!-- SVG Wave: Light → Dark -->
    <SvgWave fill-color="#13101E" class="-mt-1 bg-neutral-50" />

    <!-- ④ Category + Product Masonry Grid (Dark) -->
    <ShopSection />

    <!-- SVG Wave: Dark → Light -->
    <SvgWave fill-color="#F8F7FB" class="-mt-1 bg-dark-bg" />

    <!-- ⑤ Scene Carousel (Light) -->
    <SceneCarousel />

    <!-- SVG Wave: Light → Dark -->
    <SvgWave fill-color="#13101E" class="-mt-1 bg-neutral-50" />

    <!-- ⑥ AI Design Team (Dark) -->
    <TeamSection />

    <!-- SVG Wave: Dark → Light -->
    <SvgWave fill-color="#F8F7FB" class="-mt-1 bg-dark-bg" />

    <!-- ⑦ Testimonials (Light) - hidden if no data -->
    <TestimonialsSection />

    <!-- ⑧ Partner Logos (Light) -->
    <PartnersSection />

    <!-- ⑨ FAQ (Light) -->
    <FaqSection />

    <!-- SVG Wave: Light → Dark -->
    <SvgWave fill-color="#13101E" class="-mt-1 bg-neutral-50" />

    <!-- ⑩ Final CTA (Dark) -->
    <FinalCta />

    <!-- ⑪ Footer (Dark) — no wave, natural continuation -->
    <FooterSection />

    <!-- Vibbi Floating Companion -->
    <VibbiFloat />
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
