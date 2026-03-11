export interface SceneCard {
  id: string
  slug: string
  emoji: string
  name: string
  title: string
  description: string
  cta: string
  url: string
  bgColor: string
}

export function useScenes() {
  const scenes: SceneCard[] = [
    {
      id: '1',
      slug: 'pet-merch',
      emoji: '🐶',
      name: 'Pet Merch',
      title: 'Your Pet, Your Merch',
      description: 'Turn your furry friend into wearable art. Upload a pet photo, and AI transforms it into unique T-shirts, mugs, and phone cases that capture their personality.',
      cta: 'Create Pet Merch →',
      url: '/create/pet-merch',
      bgColor: 'from-orange-200 to-amber-100',
    },
    {
      id: '2',
      slug: 'text-memes',
      emoji: '🔤',
      name: 'Text & Memes',
      title: 'Type It. Wear It.',
      description: 'Hot takes, inside jokes, or pure chaos — type any text or meme and turn it into merch in seconds. No design skills. Just vibes.',
      cta: 'Create Meme Merch →',
      url: '/create/text-memes',
      bgColor: 'from-gray-900 to-gray-800',
    },
    {
      id: '3',
      slug: 'logo-teams',
      emoji: '💼',
      name: 'Logo & Teams',
      title: 'Brand Merch, Built Fast',
      description: 'Upload your logo, pick your products, and get branded merch for your team, event, or business. Professional quality, no minimum orders, ready in minutes.',
      cta: 'Create Brand Merch →',
      url: '/create/logo-teams',
      bgColor: 'from-slate-700 to-slate-900',
    },
    {
      id: '4',
      slug: 'photo-art',
      emoji: '📸',
      name: 'Photo & Art',
      title: 'Your Art, Museum-Quality',
      description: 'Turn your photos, illustrations, or digital art into premium prints, posters, and merch. AI preserves every detail with studio-grade quality reproduction.',
      cta: 'Create Art Merch →',
      url: '/create/photo-art',
      bgColor: 'from-amber-50 to-orange-50',
    },
    {
      id: '5',
      slug: 'anime-avatars',
      emoji: '✨',
      name: 'Anime & Avatars',
      title: 'Your OC, Made Wearable',
      description: 'Transform your anime OC, avatar, or AI-generated character into real merch. From chibi stickers to all-over-print hoodies — bring your creation to life.',
      cta: 'Create Anime Merch →',
      url: '/create/anime-avatars',
      bgColor: 'from-purple-200 to-pink-200',
    },
    {
      id: '6',
      slug: 'style-dupe',
      emoji: '💎',
      name: 'Style Dupe',
      title: 'Designer Vibes, Your Twist',
      description: 'Love a luxury look but want your own spin? AI captures the aesthetic — the layouts, textures, and mood — then remixes it with your content.',
      cta: 'Create Style Dupe →',
      url: '/create/style-dupe',
      bgColor: 'from-gray-900 to-yellow-900',
    },
  ]

  return { scenes }
}
