export interface AgentCard {
  id: string
  slug: string
  name: string
  role: string
  description: string
  tag: string
  avatarBg: string
  isLeader: boolean
  catchphrase: string
}

export function useAgentTeam() {
  const agents: AgentCard[] = [
    {
      id: '1',
      slug: 'vibbi',
      name: 'Vibbi',
      role: 'Creative Director',
      description: 'Leads the team. Understands your vibe and orchestrates the entire design process.',
      tag: '🎨 Team Lead',
      avatarBg: 'linear-gradient(135deg, #7E45F2, #3A1590)',
      isLeader: true,
      catchphrase: 'Tell me your vibe! ✨',
    },
    {
      id: '2',
      slug: 'sketchie',
      name: 'Sketchie',
      role: 'Concept Designer',
      description: 'Turns your words into visual concepts. Generates multiple design directions in seconds.',
      tag: '✏️ Ideation',
      avatarBg: 'rgba(99, 179, 237, 0.12)',
      isLeader: false,
      catchphrase: '4 options in 30s? Easy. ✏️',
    },
    {
      id: '3',
      slug: 'chromie',
      name: 'Chromie',
      role: 'Color & Style',
      description: 'Perfects palettes, gradients, and visual harmony. Makes sure every design pops.',
      tag: '🌈 Color Expert',
      avatarBg: 'rgba(236, 72, 153, 0.10)',
      isLeader: false,
      catchphrase: 'Let me make those colors pop! 🌈',
    },
    {
      id: '4',
      slug: 'mockster',
      name: 'Mockster',
      role: 'Mockup Specialist',
      description: 'Places your design on real products — T-shirts, mugs, cases — with studio-grade realism.',
      tag: '👕 Product Mockup',
      avatarBg: 'rgba(245, 158, 11, 0.10)',
      isLeader: false,
      catchphrase: 'See it on the product! 👕',
    },
    {
      id: '5',
      slug: 'trybbi',
      name: 'Trybbi',
      role: 'Try-On Agent',
      description: 'AI models try on your designs so you see exactly how they look on a real person.',
      tag: '👤 Virtual Fitting',
      avatarBg: 'rgba(168, 85, 247, 0.12)',
      isLeader: false,
      catchphrase: 'Wanna see how it looks? 👀',
    },
    {
      id: '6',
      slug: 'printoo',
      name: 'Printoo',
      role: 'Production Manager',
      description: 'Handles print-readiness, color calibration, and file prep for perfect output every time.',
      tag: '🖨️ Print-Ready',
      avatarBg: 'rgba(34, 197, 94, 0.10)',
      isLeader: false,
      catchphrase: 'Print-perfect, guaranteed! 🖨️',
    },
    {
      id: '7',
      slug: 'shippi',
      name: 'Shippi',
      role: 'Logistics Agent',
      description: 'Connects to global fulfillment. Tracks production and delivery from factory to your door.',
      tag: '📦 Global Shipping',
      avatarBg: 'rgba(59, 130, 246, 0.12)',
      isLeader: false,
      catchphrase: 'Shipped worldwide! 📦',
    },
    {
      id: '8',
      slug: 'remixo',
      name: 'Remixo',
      role: 'Remix Engine',
      description: 'Takes any existing design and reimagines it in your style. The creative recycler.',
      tag: '🔄 Remix & Adapt',
      avatarBg: 'rgba(249, 115, 22, 0.10)',
      isLeader: false,
      catchphrase: 'Let me remix that for you! 🔄',
    },
    {
      id: '9',
      slug: 'trendy',
      name: 'Trendy',
      role: 'Trend Scout',
      description: 'Scans global trends, aesthetics, and viral moments. Keeps your designs ahead of the curve.',
      tag: '🔥 Trend-Aware',
      avatarBg: 'rgba(236, 72, 153, 0.12)',
      isLeader: false,
      catchphrase: "This is trending rn! 🔥",
    },
  ]

  return { agents }
}
