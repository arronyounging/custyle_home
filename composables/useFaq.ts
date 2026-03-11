export interface FaqItem {
  question: string
  answer: string
}

export function useFaq() {
  const faqItems: FaqItem[] = [
    {
      question: 'What is Custyle?',
      answer: 'Custyle is an AI-powered platform that turns your ideas into custom merchandise. Describe what you want, and our AI MerchAgent designs it, previews it on AI models, and ships real products worldwide.',
    },
    {
      question: 'Do I need any design skills?',
      answer: 'Not at all. Just type a description, upload a photo, or pick a scene — our AI handles all the design work. You can refine by chatting, no Photoshop needed.',
    },
    {
      question: 'How does pricing work?',
      answer: 'You only pay when you order. Prices start from $19.99 depending on the product. No subscriptions required for basic use. No minimum orders.',
    },
    {
      question: 'What products can I customize?',
      answer: 'T-shirts, hoodies, mugs, phone cases, tote bags, art prints, stickers, greeting cards, and more. We\'re constantly adding new products.',
    },
    {
      question: 'How long does shipping take?',
      answer: 'Production takes 2-5 business days. Shipping varies by location: US 5-8 days, Europe 7-14 days, worldwide 10-20 days. You\'ll get a tracking number.',
    },
    {
      question: 'Who owns the design?',
      answer: 'You do. All designs you create on Custyle are yours. You can use them commercially, sell products, or share freely.',
    },
    {
      question: 'Can I sell my designs?',
      answer: 'Yes! Through our Creator Program, you can publish designs to the marketplace and earn royalties when others order your designs.',
    },
  ]

  return { faqItems }
}
