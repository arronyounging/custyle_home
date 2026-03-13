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
  creationTimeSeconds?: number
}

export type CategorySlug =
  | 'all'
  | 't-shirts'
  | 'hoodies'
  | 'sweatshirts'
  | 'long-sleeve-tees'
  | 'tank-tops'
  | 'crop-tops'
  | 'shorts'
  | 'sweatpants'
  | 'tote-bags'
  | 'hats'
  | 'phone-cases'
  | 'mouse-pads'
  | 'mugs'
  | 'tumblers'
  | 'wall-art'
  | 'candles'
  | 'jigsaw-puzzles'
  | 'playing-cards'

export interface CategoryTab {
  slug: CategorySlug
  label: string
  emoji?: string
}

export function useProducts() {
  const categories: CategoryTab[] = [
    { slug: 'all', label: 'All' },
    { slug: 't-shirts', label: 'T-Shirts' },
    { slug: 'hoodies', label: 'Hoodies' },
    { slug: 'sweatshirts', label: 'Sweatshirts' },
    { slug: 'long-sleeve-tees', label: 'Long Sleeve Tees' },
    { slug: 'tank-tops', label: 'Tank Tops' },
    { slug: 'crop-tops', label: 'Crop Tops' },
    { slug: 'shorts', label: 'Shorts' },
    { slug: 'sweatpants', label: 'Sweatpants' },
    { slug: 'tote-bags', label: 'Tote Bags' },
    { slug: 'hats', label: 'Hats' },
    { slug: 'phone-cases', label: 'Phone Cases' },
    { slug: 'mouse-pads', label: 'Mouse Pads' },
    { slug: 'mugs', label: 'Mugs' },
    { slug: 'tumblers', label: 'Tumblers' },
    { slug: 'wall-art', label: 'Wall Art' },
    { slug: 'candles', label: 'Candles' },
    { slug: 'jigsaw-puzzles', label: 'Jigsaw Puzzles' },
    { slug: 'playing-cards', label: 'Playing Cards' },
  ]

  const mockProducts: ProductCard[] = [
    { id: '1', designId: 'd1', slug: 'cyberpunk-cat-tee', name: 'Cyberpunk Neon Cat', category: 't-shirts', imageUrl: '', imageWidth: 600, imageHeight: 800, priceFrom: 24.99, creatorName: 'Alex Chen', creatorUsername: 'alexchen', isAiGenerated: true, creationTimeSeconds: 28 },
    { id: '2', designId: 'd2', slug: 'shiba-mug', name: 'Shiba Inu Coffee Lover', category: 'mugs', imageUrl: '', imageWidth: 600, imageHeight: 600, priceFrom: 16.99, creatorName: 'Mika Tanaka', creatorUsername: 'mikat', isAiGenerated: true, creationTimeSeconds: 22 },
    { id: '3', designId: 'd3', slug: 'retro-wave-hoodie', name: 'Retro Wave Sunset', category: 'hoodies', imageUrl: '', imageWidth: 600, imageHeight: 750, priceFrom: 44.99, creatorName: 'Jordan Lee', creatorUsername: 'jordanl', isAiGenerated: true, creationTimeSeconds: 35 },
    { id: '4', designId: 'd4', slug: 'abstract-art-print', name: 'Abstract Flow', category: 'art-prints', imageUrl: '', imageWidth: 600, imageHeight: 900, priceFrom: 29.99, creatorName: 'Sofia Ruiz', creatorUsername: 'sofiar', isAiGenerated: true, creationTimeSeconds: 41 },
    { id: '5', designId: 'd5', slug: 'y2k-phone-case', name: 'Y2K Butterfly Dream', category: 'phone-cases', imageUrl: '', imageWidth: 600, imageHeight: 1000, priceFrom: 19.99, creatorName: 'Zara Kim', creatorUsername: 'zarak', isAiGenerated: true, creationTimeSeconds: 18 },
    { id: '6', designId: 'd6', slug: 'anime-tote', name: 'Kawaii Anime Girl', category: 'tote-bags', imageUrl: '', imageWidth: 600, imageHeight: 600, priceFrom: 22.99, creatorName: 'Yuki Sato', creatorUsername: 'yukis', isAiGenerated: true, creationTimeSeconds: 30 },
    { id: '7', designId: 'd7', slug: 'meme-stickers', name: 'Doge to the Moon', category: 'stickers', imageUrl: '', imageWidth: 600, imageHeight: 600, priceFrom: 8.99, creatorName: 'Max Rivera', creatorUsername: 'maxr', isAiGenerated: true, creationTimeSeconds: 15 },
    { id: '8', designId: 'd8', slug: 'galaxy-tee', name: 'Galaxy Explorer', category: 't-shirts', imageUrl: '', imageWidth: 600, imageHeight: 800, priceFrom: 26.99, creatorName: 'Luna Park', creatorUsername: 'lunap', isAiGenerated: true, creationTimeSeconds: 32 },
    { id: '9', designId: 'd9', slug: 'minimal-hoodie', name: 'Clean Lines Minimal', category: 'hoodies', imageUrl: '', imageWidth: 600, imageHeight: 750, priceFrom: 42.99, creatorName: 'Ethan Wu', creatorUsername: 'ethanw', isAiGenerated: true, creationTimeSeconds: 25 },
    { id: '10', designId: 'd10', slug: 'cat-mug', name: 'Grumpy Cat Monday', category: 'mugs', imageUrl: '', imageWidth: 600, imageHeight: 600, priceFrom: 15.99, creatorName: 'Chloe Davis', creatorUsername: 'chloed', isAiGenerated: true, creationTimeSeconds: 19 },
    { id: '11', designId: 'd11', slug: 'floral-phone', name: 'Botanical Garden', category: 'phone-cases', imageUrl: '', imageWidth: 600, imageHeight: 1000, priceFrom: 21.99, creatorName: 'Lily Chen', creatorUsername: 'lilyc', isAiGenerated: true, creationTimeSeconds: 27 },
    { id: '12', designId: 'd12', slug: 'street-art-print', name: 'Urban Graffiti', category: 'art-prints', imageUrl: '', imageWidth: 600, imageHeight: 800, priceFrom: 34.99, creatorName: 'DJ Banksy', creatorUsername: 'djb', isAiGenerated: true, creationTimeSeconds: 38 },
    { id: '13', designId: 'd13', slug: 'pet-tshirt', name: 'My Dog Is My Valentine', category: 't-shirts', imageUrl: '', imageWidth: 600, imageHeight: 800, priceFrom: 24.99, creatorName: 'Sarah Kim', creatorUsername: 'sarahk', isAiGenerated: true, creationTimeSeconds: 21 },
    { id: '14', designId: 'd14', slug: 'holographic-sticker', name: 'Holographic Stars', category: 'stickers', imageUrl: '', imageWidth: 600, imageHeight: 600, priceFrom: 6.99, creatorName: 'Kai Nakamura', creatorUsername: 'kain', isAiGenerated: true, creationTimeSeconds: 12 },
    { id: '15', designId: 'd15', slug: 'festival-tote', name: 'Festival Season', category: 'tote-bags', imageUrl: '', imageWidth: 600, imageHeight: 600, priceFrom: 19.99, creatorName: 'Rio Santos', creatorUsername: 'rios', isAiGenerated: true, creationTimeSeconds: 33 },
    { id: '16', designId: 'd16', slug: 'birthday-card', name: 'AI Birthday Wishes', category: 'greeting-cards', imageUrl: '', imageWidth: 600, imageHeight: 800, priceFrom: 4.99, creatorName: 'Emma Taylor', creatorUsername: 'emmat', isAiGenerated: true, creationTimeSeconds: 16 },
  ]

  return { categories, mockProducts }
}
