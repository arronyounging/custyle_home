<template>
  <section class="bg-neutral-50 relative">
    <div class="max-w-[1200px] mx-auto px-6 py-20">
      <!-- Section Header -->
      <SectionHeader
        pill="⚡ How It Works"
        subtitle="No design tools. No minimum orders. Just your creativity and AI."
        subtitle-max-width="560px"
      >
        <template #title>
          From Idea to Merch <span class="text-purple-500">in Minutes</span>
        </template>
      </SectionHeader>

      <!-- Micro-Comparison Bar -->
      <div class="scroll-animate max-w-[640px] mx-auto mb-16 space-y-2 text-sm" data-delay="0.2">
        <p class="text-neutral-400 line-through">
          🐌 The old way: Photoshop → Export → Upload → Mockup → Hope
        </p>
        <p class="text-purple-500 font-semibold">
          ⚡ Custyle: Describe it → AI designs → Try on → Ship
        </p>
      </div>

      <!-- Block 1: Chat to Create -->
      <CapabilityBlock
        :step="1"
        title="Chat to Create"
        description="Describe your idea in plain words — or drop a photo. Our AI MerchAgent generates multiple design variations in seconds. Not happy? Keep chatting to refine until it's perfect."
        :highlights="['⚡ 30-Second Designs', '💬 Chat Interface', '🔄 Unlimited Revisions']"
        image-side="right"
        class="mt-16"
      />

      <!-- Block 2: See It Before You Make It -->
      <CapabilityBlock
        :step="2"
        title="See It Before You Make It"
        description="No more guessing. AI models try on your design so you see exactly how it looks — the fit, the colors, the vibe. Pick your style, preview on different body types, and order with confidence."
        :highlights="['👤 AI Model Try-On', '👕 Multiple Body Types', '🎨 Studio-Grade Quality']"
        image-side="left"
        class="mt-20"
      />

      <!-- Block 3: Real Products, Shipped Worldwide -->
      <CapabilityBlock
        :step="3"
        title="Real Products, Shipped Worldwide"
        description="Your design becomes a real product — printed on premium materials, packed with care, and shipped to your door. Order just one piece or a hundred. No minimums, no inventory, no hassle."
        :highlights="['📦 No Minimum Order', '🌍 Global Shipping', '✨ Premium Quality']"
        :trust-tags="['✅ On-Demand Production', '✅ Quality Guaranteed', '✅ Easy Returns']"
        image-side="right"
        class="mt-20"
      />

      <!-- Bottom CTA -->
      <div class="text-center mt-16 scroll-animate" data-delay="0.2">
        <p class="text-xl md:text-2xl font-bold text-neutral-950 mb-6">Ready to bring your idea to life?</p>
        <CTAButton to="/create" size="lg">✨ Start Creating — Free</CTAButton>
      </div>
    </div>
  </section>
</template>
