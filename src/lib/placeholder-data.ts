import { MarketCategory, Testimonial, FaqItem, Portfolio, Partner } from './types';

export const marketCategories: MarketCategory[] = [
  {
    id: 'market-space-exploration',
    title: 'Space Exploration',
    description: 'Predict milestones in space travel, from the first crewed mission to Mars to the discovery of exoplanetary life.',
    imageId: 'market-space-exploration',
  },
  {
    id: 'market-geopolitics',
    title: 'Geopolitical Events',
    description: 'Forecast the outcomes of major international elections, treaty negotiations, and shifts in global power dynamics.',
    imageId: 'market-geopolitics',
  },
  {
    id: 'market-longevity',
    title: 'Biotech & Longevity',
    description: 'Forecast breakthroughs in life extension, from gene editing therapies to radical advances in regenerative medicine.',
    imageId: 'market-longevity',
  },
  {
    id: 'market-virtual-economies',
    title: 'Virtual Economies',
    description: 'Bet on the future of digital worlds, including the market caps of major metaverses and virtual real estate values.',
    imageId: 'market-virtual-economies',
  },
  {
    id: 'market-advanced-materials',
    title: 'Advanced Materials',
    description: 'Trade on the discovery and adoption of revolutionary materials like room-temperature superconductors and graphene.',
    imageId: 'market-advanced-materials',
  },
  {
    id: 'market-neurotechnology',
    title: 'Neurotechnology',
    description: 'Predict the development of brain-computer interfaces, neural prosthetics, and technologies for cognitive enhancement.',
    imageId: 'market-neurotechnology',
  },
];

export const testimonials: Testimonial[] = [
  {
    name: 'Dr. Aris Thorne',
    handle: 'Astrophysicist',
    quote: "The space exploration markets are incredibly well-informed. It's a surprisingly accurate barometer of informed consensus on major aerospace and cosmological milestones.",
    imageId: 'testimonial-13',
  },
  {
    name: 'Kaelen',
    handle: 'Biohacker & Longevity Advocate',
    quote: "Myriad's biotech markets are sharper than most analyst reports. The collective intelligence here moves faster than traditional finance.",
    imageId: 'testimonial-14',
  },
  {
    name: 'Synth',
    handle: 'VR Developer & Metaverse Architect',
    quote: 'The virtual economy markets give me a real-time pulse on where the digital frontier is heading. It’s essential data for anyone building in this space.',
    imageId: 'testimonial-15',
  },
  {
    name: 'Marcus Vance',
    handle: 'Quantitative Trader',
    quote: "Myriad provides liquidity and tight spreads on markets you won't find anywhere else. The API is robust and the data is clean, making it a powerful tool for any quant.",
    imageId: 'testimonial-17',
  },
];

export const faqData: FaqItem[] = [
    {
    question: "How are markets with subjective outcomes resolved?",
    answer: "For markets where the outcome isn't a simple number, we designate a trusted, independent oracle or a panel of experts at the time of market creation. Their judgment, based on pre-defined criteria, is final. All resolution criteria are transparently listed on the market page."
  },
  {
    question: "What are your data sources for resolving markets?",
    answer: "Each market's resolution source is specified upfront. We use a hierarchy of reliable sources, such as official government statistics, reports from major scientific bodies (like NASA or WHO), and data feeds from established financial markets."
  },
  {
    question: "How does Myriad make money?",
    answer: "We believe in aligning our success with our users'. We charge a small, variable fee (typically 1-2%) only on your net profits from a market. If you don't make a profit, you don't pay a fee. There are no fees on trades, deposits, or withdrawals."
  },
    {
    question: "Is this platform regulated?",
    answer: "We operate in compliance with all applicable regulations in the jurisdictions we serve. Our platform is not available in regions where prediction markets are restricted. We use robust KYC/AML procedures to ensure a safe and legal trading environment."
  },
  {
    question: "Can I use bots or APIs to trade?",
    answer: "Yes. We offer a comprehensive REST and WebSocket API for professional traders and developers to build automated trading strategies and integrate our data into their own applications. You can find the documentation in our Resources section."
  }
];

export const userPortfolio: Portfolio = {
  totalValue: 78320.00,
  totalPnl: 28320.00,
  pnlPercentage: 56.64,
  openPositions: [
    {
      id: 'p1',
      event: "Will SpaceX land a crewed mission on Mars by 2035?",
      outcome: 'Yes',
      shares: 5000,
      entryPrice: 0.25,
      currentPrice: 0.38,
      value: 1900,
      pnl: 650,
    },
    {
      id: 'p2',
      event: "Will the winner of the next US Presidential Election be from the Republican party?",
      outcome: 'Yes',
      shares: 10000,
      entryPrice: 0.50,
      currentPrice: 0.62,
      value: 6200,
      pnl: 1200,
    },
    {
      id: 'p3',
      event: 'Will a room-temperature superconductor be commercially available by 2028?',
      outcome: 'No',
      shares: 2000,
      entryPrice: 0.90,
      currentPrice: 0.75,
      value: 1500,
      pnl: 300,
    },
  ],
  tradeHistory: [
    {
      id: 't4',
      event: "Will SpaceX land a crewed mission on Mars by 2035?",
      type: 'Buy',
      outcome: 'Yes',
      shares: 5000,
      price: 0.25,
      date: '2024-05-10',
    },
    {
      id: 't5',
      event: "Will the winner of the next US Presidential Election be from the Republican party?",
      type: 'Buy',
      outcome: 'Yes',
      shares: 10000,
      price: 0.50,
      date: '2024-05-12',
    },
     {
      id: 't6',
      event: 'Will a room-temperature superconductor be commercially available by 2028?',
      type: 'Sell',
      outcome: 'No',
      shares: 2000,
      price: 0.90,
      date: '2024-06-15',
    },
  ],
};

export const partners: Partner[] = [
  { id: 'p1', name: 'QuantumLeap', imageId: 'partner-logo-1' },
  { id: 'p2', name: 'Nexus AI', imageId: 'partner-logo-2' },
  { id: 'p3', name: 'Synthverse', imageId: 'partner-logo-3' },
  { id: 'p4', name: 'Geodata Inc.', imageId: 'partner-logo-4' },
  { id: 'p5', name: 'BioGen', imageId: 'partner-logo-5' },
  { id: 'p6', name: 'Evolve Markets', imageId: 'partner-logo-6' },
  { id: 'p7', name: 'Oracle DAO', imageId: 'partner-logo-7' },
  { id: 'p8', name: 'Momentum Labs', imageId: 'partner-logo-8' },
];
