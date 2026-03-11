export interface NavItem {
  label: string
  url: string
  icon?: string
  hook?: string
  sku?: string
  children?: NavItem[]
  groups?: NavGroup[]
}

export interface NavGroup {
  title: string
  items: NavItem[]
}

export function useNavigation() {
  const createItems: NavItem[] = [
    { label: 'Pet Merch', url: '/create/pet-merch', icon: '🐶', hook: 'Turn your pet into wearable art' },
    { label: 'Text & Memes', url: '/create/text-memes', icon: '🔤', hook: 'Type it. Wear it. Meme it.' },
    { label: 'Logo & Teams', url: '/create/logo-teams', icon: '💼', hook: 'Brand merch in minutes' },
    { label: 'Photo & Art', url: '/create/photo-art', icon: '📸', hook: 'Your photos, museum-quality' },
    { label: 'Anime & Avatars', url: '/create/anime-avatars', icon: '✨', hook: 'Your OC, your rules' },
    { label: 'Style Dupe', url: '/create/style-dupe', icon: '💎', hook: 'Designer vibes, your twist' },
  ]

  const productItems: NavItem[] = [
    { label: 'T-Shirts', url: '/products/t-shirts', sku: '15+ styles' },
    { label: 'Hoodies & Sweatshirts', url: '/products/hoodies', sku: '8+ styles' },
    { label: 'Mugs & Drinkware', url: '/products/mugs', sku: '6+ styles' },
    { label: 'Phone Cases', url: '/products/phone-cases', sku: '10+ styles' },
    { label: 'Tote Bags', url: '/products/tote-bags', sku: '4+ styles' },
    { label: 'Art Prints & Posters', url: '/products/art-prints', sku: '5+ styles' },
    { label: 'Stickers', url: '/products/stickers', sku: '3+ styles' },
    { label: 'Greeting Cards', url: '/products/greeting-cards', sku: '2+ styles' },
  ]

  const aiToolsGroups: NavGroup[] = [
    {
      title: 'DESIGN TOOLS',
      items: [
        { label: 'AI Background Remover', url: '/ai-tools/background-remover' },
        { label: 'AI Background Generator', url: '/ai-tools/background-generator' },
        { label: 'AI Object Remover', url: '/ai-tools/object-remover' },
        { label: 'Image Enhancer / Upscaler', url: '/ai-tools/image-upscaler' },
        { label: 'AI Image Extender', url: '/ai-tools/image-extender' },
        { label: 'AI Image Recolor', url: '/ai-tools/image-recolor' },
        { label: 'AI Logo Generator', url: '/ai-tools/logo-generator' },
      ],
    },
    {
      title: 'COMMERCE TOOLS',
      items: [
        { label: 'AI Mockup Generator', url: '/ai-tools/mockup-generator' },
        { label: 'AI Templates', url: '/ai-tools/templates' },
        { label: 'AI Backgrounds', url: '/ai-tools/product-backgrounds' },
        { label: 'Image Translation', url: '/ai-tools/image-translation' },
        { label: 'Product AnyShoot', url: '/ai-tools/product-anyshoot' },
      ],
    },
    {
      title: 'MODEL & TRY-ON',
      items: [
        { label: 'Virtual Try-On', url: '/ai-tools/virtual-try-on' },
        { label: 'AI Model - Mannequin', url: '/ai-tools/ai-model-mannequin' },
        { label: 'AI Model - Flatlay', url: '/ai-tools/ai-model-flatlay' },
        { label: 'Footwear Model', url: '/ai-tools/footwear-model' },
        { label: 'AI Model Swap', url: '/ai-tools/model-swap' },
        { label: 'AI Avatars', url: '/ai-tools/ai-avatars' },
        { label: 'Fashion Reels', url: '/ai-tools/fashion-reels' },
      ],
    },
  ]

  const exploreGroups: NavGroup[] = [
    {
      title: 'DISCOVER',
      items: [
        { label: 'Gallery', url: '/gallery' },
        { label: 'Trending', url: '/gallery?sort=trending' },
        { label: 'Weekly Challenge', url: '/challenge' },
      ],
    },
    {
      title: 'LEARN',
      items: [
        { label: 'How It Works', url: '/how-it-works' },
        { label: 'Help Center', url: '/help' },
      ],
    },
    {
      title: 'COMMUNITY',
      items: [
        { label: 'Discord', url: 'https://discord.gg/custyle' },
        { label: 'Creator Program', url: '/creators' },
      ],
    },
  ]

  return {
    createItems,
    productItems,
    aiToolsGroups,
    exploreGroups,
  }
}
