export interface Article {
  slug: string
  title: string
  dek: string
  category: 'Plant care' | 'Styling' | 'Studio notes'
  readTime: string
  date: string
  image: string
  alt: string
  /** object-position for cropped frames: x applies to tall frames, y to wide banners. */
  position?: string
  related: string[]
  body: ({ type: 'p'; text: string } | { type: 'h2'; text: string } | { type: 'ul'; items: string[] })[]
}

export const articles: Article[] = [
  {
    slug: 'reading-the-light-in-your-home',
    title: 'Reading the light in your home',
    dek: 'Before you choose a plant, learn to see the light you already have. A simple, ten-minute walk-through.',
    category: 'Plant care',
    readTime: '6 min read',
    date: '2 Dec 2026',
    image: 'journal/reading-light',
    alt: 'Morning sun falling across a living room, from a bright patch by the window to a shaded corner with a ZZ plant',
    related: ['snake-plant-laurentii', 'olive-tree', 'pilea-peperomioides'],
    body: [
      { type: 'p', text: 'Most plant problems are light problems in disguise. Yellow leaves, leggy stems and plants that simply sit there doing nothing are usually telling you the same thing: the light is not what they need.' },
      { type: 'h2', text: 'Start with the window' },
      { type: 'p', text: 'Which way does your main window face? South-facing glass (in the northern hemisphere) gets strong sun for most of the day. East gets soft morning sun, west gets warmer afternoon sun, and north gets gentle, even light with no direct rays.' },
      { type: 'h2', text: 'The shadow test' },
      { type: 'p', text: 'At midday, hold your hand about 30 cm above the spot where you want a plant. A sharp, crisp shadow means bright light. A soft shadow with blurry edges means medium light. A faint shadow, or barely any, means low light.' },
      { type: 'ul', items: ['Bright light: olive trees, Bird of Paradise, succulents.', 'Medium light: Monstera, Ficus Audrey, Pilea.', 'Low light: ZZ plant, Snake plant, Parlor palm.'] },
      { type: 'h2', text: 'Distance matters more than you think' },
      { type: 'p', text: 'Light drops off quickly as you move away from glass. A spot two metres from a bright window can receive less than a quarter of the light on the sill. If a plant is struggling, moving it closer is often the whole fix.' },
      { type: 'p', text: 'Not sure where to begin? Our plant finder asks five quick questions about your space and suggests three plants that will be happy there.' },
    ],
  },
  {
    slug: 'styling-plants-like-furniture',
    title: 'Styling plants like furniture',
    dek: 'Scale, grouping and negative space: how interior designers place plants so a room feels finished.',
    category: 'Styling',
    readTime: '5 min read',
    date: '24 Nov 2026',
    image: 'journal/styling-plants',
    alt: 'A living room where a bird of paradise, a trio of plants on an oak sideboard and a small pilea are placed like furniture',
    related: ['bird-of-paradise', 'travertine-plinth-planter', 'ceramic-arc-planter'],
    body: [
      { type: 'p', text: 'The difference between a room with plants and a styled room is rarely the plants themselves. It is how they are placed. Treat a large plant the way you would treat an armchair or a lamp, and the room starts to make sense.' },
      { type: 'h2', text: 'One statement, then supporting roles' },
      { type: 'p', text: 'Choose one plant with real scale, such as a Bird of Paradise or an olive tree, and give it space to breathe. Then add two or three smaller plants that echo its colour or leaf shape, rather than competing with it.' },
      { type: 'h2', text: 'Group in odd numbers, vary the height' },
      { type: 'p', text: 'Groups of three feel natural. Lift one plant on a plinth or a stack of books, keep one low, and let one trail. The eye travels between them instead of stopping.' },
      { type: 'ul', items: ['Match planter materials within a room: two tones at most.', 'Leave a hand’s width between leaves and walls.', 'Use corners for height, surfaces for texture.'] },
      { type: 'h2', text: 'Let the pot do some of the work' },
      { type: 'p', text: 'A beautiful planter turns a plant into an object. Honed stone and matte stoneware read as calm and expensive; terracotta reads warm and relaxed. Pick the mood first, then the plant.' },
    ],
  },
  {
    slug: 'a-gentle-guide-to-watering',
    title: 'A gentle guide to watering',
    dek: 'Why schedules fail, what your soil is telling you, and the one habit that keeps most plants alive.',
    category: 'Plant care',
    readTime: '4 min read',
    date: '15 Nov 2026',
    image: 'journal/watering-guide',
    alt: 'Hands watering a pothos at the soil with a long-spout watering can by a sunny window',
    position: '68% 30%',
    related: ['long-spout-watering-can', 'botanical-care-kit', 'zz-plant'],
    body: [
      { type: 'p', text: 'More houseplants are lost to kindness than neglect. Watering on a fixed schedule ignores the season, the light and the size of the pot, which is why “once a week” so often goes wrong.' },
      { type: 'h2', text: 'Check before you pour' },
      { type: 'p', text: 'Push a finger into the soil up to the second knuckle. If it feels dry, water. If it feels cool and damp, wait a few days. That one habit solves most problems.' },
      { type: 'h2', text: 'Water deeply, then let it drain' },
      { type: 'p', text: 'When you do water, water thoroughly until it runs from the drainage hole, then empty the saucer after fifteen minutes. Roots sitting in water cannot breathe.' },
      { type: 'ul', items: ['Winter: most plants need roughly half as much water.', 'Terracotta dries faster than glazed pots.', 'Bigger pots hold moisture for longer.'] },
    ],
  },
  {
    slug: 'inside-the-verdant-glasshouse',
    title: 'Inside the VERDANT glasshouse',
    dek: 'Why every plant spends two quiet weeks with us before it travels to you.',
    category: 'Studio notes',
    readTime: '3 min read',
    date: '6 Nov 2026',
    image: 'journal/glasshouse-bench',
    alt: 'Rows of young plants in terracotta pots along a propagation bench in a sunlit glasshouse',
    related: ['monstera-deliciosa', 'ficus-audrey', 'calathea-orbifolia'],
    body: [
      { type: 'p', text: 'Plants do not love change. A move from a grower’s polytunnel to a living room is a big shift in light, temperature and humidity, and many plants drop leaves in protest.' },
      { type: 'h2', text: 'Two weeks of settling' },
      { type: 'p', text: 'That is why every VERDANT plant spends around two weeks in our glasshouse first. Light and temperature sit closer to a home, so the plant adjusts gradually. We check roots, clean leaves and repot where needed.' },
      { type: 'h2', text: 'Packed to arrive upright' },
      { type: 'p', text: 'Each plant is wrapped in recycled paper and braced upright in its box, with a care card written for that exact plant. Our aim is simple: it should look as good on day one in your home as it did on our bench.' },
    ],
  },
]

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug)
