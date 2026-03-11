<template>
  <footer class="bg-neutral-900">
    <div class="max-w-[1200px] mx-auto px-6 pt-16 pb-8">
      <!-- Links Grid -->
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-6">
        <!-- Brand Column -->
        <div class="col-span-2 md:col-span-3 lg:col-span-1 mb-4 lg:mb-0">
          <NuxtLink to="/" class="font-display font-bold text-xl text-white">Custyle</NuxtLink>
          <p class="text-sm text-white/50 mt-2">Your Vibe, Made Real</p>
          <!-- Social icons -->
          <div class="flex items-center gap-4 mt-4">
            <a v-for="social in socials" :key="social.name" :href="social.url" target="_blank" rel="noopener noreferrer" class="text-white/40 hover:text-white transition-colors" :aria-label="social.name">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path :d="social.icon" /></svg>
            </a>
          </div>
        </div>

        <!-- Link Columns -->
        <div v-for="column in footerColumns" :key="column.title">
          <h6 class="text-sm font-semibold text-white uppercase tracking-wider mb-4">{{ column.title }}</h6>
          <ul class="space-y-0">
            <li v-for="link in column.links" :key="link.url">
              <NuxtLink :to="link.url" class="block py-1 text-sm text-white/50 hover:text-white transition-colors leading-8">
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>

      <!-- Divider -->
      <div class="border-t border-white/[0.08] mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p class="text-[13px] text-white/35">© 2026 Custyle. All rights reserved.</p>
        <p class="text-[13px] text-white/35">Made with ❤️ for creators · Powered by AI</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const footerColumns = [
  {
    title: 'Product',
    links: [
      { label: 'AI MerchAgent', url: '/create' },
      { label: 'AI Try-On', url: '/ai-tools/virtual-try-on' },
      { label: 'Mockup Generator', url: '/ai-tools/mockup-generator' },
      { label: 'Pricing', url: '/pricing' },
    ],
  },
  {
    title: 'Catalog',
    links: [
      { label: 'T-Shirts', url: '/products/t-shirts' },
      { label: 'Hoodies', url: '/products/hoodies' },
      { label: 'Mugs', url: '/products/mugs' },
      { label: 'Phone Cases', url: '/products/phone-cases' },
      { label: 'All Products', url: '/products' },
    ],
  },
  {
    title: 'AI Tools',
    links: [
      { label: 'Background Remover', url: '/ai-tools/background-remover' },
      { label: 'Image Upscaler', url: '/ai-tools/image-upscaler' },
      { label: 'AI Avatars', url: '/ai-tools/ai-avatars' },
      { label: 'All AI Tools', url: '/ai-tools' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', url: '/blog' },
      { label: 'How It Works', url: '/how-it-works' },
      { label: 'Help Center', url: '/help' },
      { label: 'Creator Program', url: '/creators' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', url: '/about' },
      { label: 'For Business', url: '/business' },
      { label: 'Privacy Policy', url: '/privacy' },
      { label: 'Terms of Service', url: '/terms' },
    ],
  },
]

const socials = [
  { name: 'X (Twitter)', url: 'https://x.com/custyle', icon: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
  { name: 'Instagram', url: 'https://instagram.com/custyle', icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z' },
  { name: 'Pinterest', url: 'https://pinterest.com/custyle', icon: 'M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z' },
  { name: 'Discord', url: 'https://discord.gg/custyle', icon: 'M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.947 2.418-2.157 2.418z' },
]
</script>
