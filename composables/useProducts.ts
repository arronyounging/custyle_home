export interface ProductCard {
  id: string
  designId: string
  slug: string
  name: string
  category: string
  imageUrl: string
  imageWidth: number
  imageHeight: number
  priceFrom: number
  creatorName: string
  creatorUsername: string
  isAiGenerated: boolean
}

export type CategorySlug =
  | 'all'
  | 't-shirts'
  | 'hoodies'
  | 'mugs'
  | 'phone-cases'
  | 'tote-bags'
  | 'art-prints'
  | 'stickers'
  | 'greeting-cards'

export interface CategoryTab {
  slug: CategorySlug
  label: string
  emoji?: string
}

export function useProducts() {
  const categories: CategoryTab[] = [
    { slug: 'all', label: 'All', emoji: '✨' },
    { slug: 't-shirts', label: 'T-Shirts' },
    { slug: 'hoodies', label: 'Hoodies' },
    { slug: 'mugs', label: 'Mugs' },
    { slug: 'phone-cases', label: 'Phone Cases' },
    { slug: 'tote-bags', label: 'Tote Bags' },
    { slug: 'art-prints', label: 'Art Prints' },
    { slug: 'stickers', label: 'Stickers' },
    { slug: 'greeting-cards', label: 'Greeting Cards' },
  ]

  // Mock product data for development
  const mockProducts: ProductCard[] = [
    { id: '1', designId: 'd1', slug: 'cyberpunk-cat-tee', name: 'Cyberpunk Neon Cat', category: 't-shirts', imageUrl: '', imageWidth: 600, imageHeight: 800, priceFrom: 24.99, creatorName: 'Alex Chen', creatorUsername: 'alexchen', isAiGenerated: true },
    { id: '2', designId: 'd2', slug: 'shiba-mug', name: 'Shiba Inu Coffee Lover', category: 'mugs', imageUrl: '', imageWidth: 600, imageHeight: 600, priceFrom: 16.99, creatorName: 'Mika Tanaka', creatorUsername: 'mikat', isAiGenerated: true },
    { id: '3', designId: 'd3', slug: 'retro-wave-hoodie', name: 'Retro Wave Sunset', category: 'hoodies', imageUrl: '', imageWidth: 600, imageHeight: 750, priceFrom: 44.99, creatorName: 'Jordan Lee', creatorUsername: 'jordanl', isAiGenerated: true },
    { id: '4', designId: 'd4', slug: 'abstract-art-print', name: 'Abstract Flow', category: 'art-prints', imageUrl: '', imageWidth: 600, imageHeight: 900, priceFrom: 29.99, creatorName: 'Sofia Ruiz', creatorUsername: 'sofiar', isAiGenerated: true },
    { id: '5', designId: 'd5', slug: 'y2k-phone-case', name: 'Y2K Butterfly Dream', category: 'phone-cases', imageUrl: '', imageWidth: 600, imageHeight: 1000, priceFrom: 19.99, creatorName: 'Zara Kim', creatorUsername: 'zarak', isAiGenerated: true },
    { id: '6', designId: 'd6', slug: 'anime-tote', name: 'Kawaii Anime Girl', category: 'tote-bags', imageUrl: '', imageWidth: 600, imageHeight: 600, priceFrom: 22.99, creatorName: 'Yuki Sato', creatorUsername: 'yukis', isAiGenerated: true },
    { id: '7', designId: 'd7', slug: 'meme-stickers', name: 'Doge to the Moon', category: 'stickers', imageUrl: '', imageWidth: 600, imageHeight: 600, priceFrom: 8.99, creatorName: 'Max Rivera', creatorUsername: 'maxr', isAiGenerated: true },
    { id: '8', designId: 'd8', slug: 'galaxy-tee', name: 'Galaxy Explorer', category: 't-shirts', imageUrl: '', imageWidth: 600, imageHeight: 800, priceFrom: 26.99, creatorName: 'Luna Park', creatorUsername: 'lunap', isAiGenerated: true },
    { id: '9', designId: 'd9', slug: 'minimal-hoodie', name: 'Clean Lines Minimal', category: 'hoodies', imageUrl: '', imageWidth: 600, imageHeight: 750, priceFrom: 42.99, creatorName: 'Ethan Wu', creatorUsername: 'ethanw', isAiGenerated: true },
    { id: '10', designId: 'd10', slug: 'cat-mug', name: 'Grumpy Cat Monday', category: 'mugs', imageUrl: '', imageWidth: 600, imageHeight: 600, priceFrom: 15.99, creatorName: 'Chloe Davis', creatorUsername: 'chloed', isAiGenerated: true },
    { id: '11', designId: 'd11', slug: 'floral-phone', name: 'Botanical Garden', category: 'phone-cases', imageUrl: '', imageWidth: 600, imageHeight: 1000, priceFrom: 21.99, creatorName: 'Lily Chen', creatorUsername: 'lilyc', isAiGenerated: true },
    { id: '12', designId: 'd12', slug: 'street-art-print', name: 'Urban Graffiti', category: 'art-prints', imageUrl: '', imageWidth: 600, imageHeight: 800, priceFrom: 34.99, creatorName: 'DJ Banksy', creatorUsername: 'djb', isAiGenerated: true },
    { id: '13', designId: 'd13', slug: 'pet-tshirt', name: 'My Dog Is My Valentine', category: 't-shirts', imageUrl: '', imageWidth: 600, imageHeight: 800, priceFrom: 24.99, creatorName: 'Sarah Kim', creatorUsername: 'sarahk', isAiGenerated: true },
    { id: '14', designId: 'd14', slug: 'holographic-sticker', name: 'Holographic Stars', category: 'stickers', imageUrl: '', imageWidth: 600, imageHeight: 600, priceFrom: 6.99, creatorName: 'Kai Nakamura', creatorUsername: 'kain', isAiGenerated: true },
    { id: '15', designId: 'd15', slug: 'festival-tote', name: 'Festival Season', category: 'tote-bags', imageUrl: '', imageWidth: 600, imageHeight: 600, priceFrom: 19.99, creatorName: 'Rio Santos', creatorUsername: 'rios', isAiGenerated: true },
    { id: '16', designId: 'd16', slug: 'birthday-card', name: 'AI Birthday Wishes', category: 'greeting-cards', imageUrl: '', imageWidth: 600, imageHeight: 800, priceFrom: 4.99, creatorName: 'Emma Taylor', creatorUsername: 'emmat', isAiGenerated: true },
  ]

  return { categories, mockProducts }
}
