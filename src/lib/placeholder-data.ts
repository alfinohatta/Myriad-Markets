import { MarketCategory, Testimonial, FaqItem, Portfolio } from './types';

export const marketCategories: MarketCategory[] = [
  {
    id: 'space-exploration',
    title: 'Space Exploration',
    description: 'Trade on rocket launch successes, planetary discoveries, and the future of space tourism.',
    imageId: 'market-space',
  },
  {
    id: 'biotech',
    title: 'Biotech Breakthroughs',
    description: 'Predict the success of new medical treatments, gene editing advancements, and pharmaceutical trials.',
    imageId: 'market-biotech',
  },
  {
    id: 'ai-robotics',
    title: 'AI & Robotics',
    description: 'Forecast the next big AI model release, milestones in robotics, and the adoption of autonomous systems.',
    imageId: 'market-ai',
  },
  {
    id: 'supply-chain',
    title: 'Global Supply Chains',
    description: 'Trade on shipping port volumes, manufacturing outputs, and the resilience of global trade routes.',
    imageId: 'market-supplychain',
  },
  {
    id: 'renewables',
    title: 'Renewable Energy',
    description: 'Bet on the market share of solar vs. wind, battery technology breakthroughs, and carbon pricing.',
    imageId: 'market-renewables',
  },
  {
    id: 'future-of-work',
    title: 'The Future of Work',
    description: 'Predict trends in remote work adoption, the impact of automation on jobs, and corporate real estate values.',
    imageId: 'market-future-work',
  },
];

export const testimonials: Testimonial[] = [
  {
    name: 'Alexei V.',
    handle: 'Astrophysics PhD',
    quote: "The space exploration markets are incredibly well-researched. It's thrilling to apply my domain knowledge to predict launch outcomes. The platform is clean and responsive.",
    imageId: 'testimonial-9',
  },
  {
    name: 'Dr. Lena Hanson',
    handle: 'Biotech Investor',
    quote: "Myriad provides unique alpha. The biotech markets often front-run public market sentiment, giving a real edge to those who do their homework.",
    imageId: 'testimonial-10',
  },
  {
    name: 'Samira Jones',
    handle: 'Logistics Manager',
    quote: "I manage supply chains for a living. Being able to trade on port traffic and commodity futures is both fun and professionally insightful. Highly recommend.",
    imageId: 'testimonial-11',
  },
  {
    name: 'Chloe Davis',
    handle: 'AI Researcher',
    quote: "This is the smartest way to track sentiment around AI development. The discussions in the market comments are often as valuable as the price action itself.",
    imageId: 'testimonial-12',
  },
];

export const faqData: FaqItem[] = [
  {
    question: "What are 'Points' markets vs 'USD₮' markets?",
    answer: "Points markets use a non-monetary currency for you to practice and compete on leaderboards without financial risk. USD₮ (Tether) markets are real-money markets where your profits and losses have tangible value."
  },
  {
    question: "How do you handle market resolution?",
    answer: "Each market has a specific, objective resolution source defined at its creation (e.g., a report from a specific government agency, a live event outcome). Our resolution committee verifies the outcome against this source. The process is transparent and auditable."
  },
  {
    question: "What's the difference between buying 'Yes' and selling 'No'?",
    answer: "Functionally, they are similar but not identical. Buying 'Yes' means you profit if the outcome is Yes. Selling 'No' means you are taking the other side of a 'No' bet, which also profits if the outcome is 'Yes'. The prices may differ slightly based on order book depth."
  },
  {
    question: "Are my funds secure?",
    answer: "Yes. User funds in USD₮ markets are held in segregated, multi-signature cold storage wallets. We partner with leading digital asset custodians to ensure the highest level of security."
  },
  {
    question: "What is a 'Market Maker'?",
    answer: "A Market Maker is a user who provides liquidity to a market by placing both buy and sell orders, hoping to profit from the spread. This should make it easier for other traders to get their orders filled instantly. We offer fee rebates for high-volume market makers."
  },
  {
    question: "How are fees calculated?",
    answer: "We charge a 2% fee only on your net winnings when you close a position or when a market resolves. There are no fees for trading, depositing, or withdrawing funds. If you lose on a trade, you pay no fees."
  }
];

export const userPortfolio: Portfolio = {
  totalValue: 31050.25,
  totalPnl: 8050.25,
  pnlPercentage: 35.0,
  openPositions: [
    {
      id: 'p1',
      event: "Will SpaceX's Starship complete an orbital flight by end of Q4?",
      outcome: 'Yes',
      shares: 1000,
      entryPrice: 0.60,
      currentPrice: 0.75,
      value: 750,
      pnl: 150,
    },
    {
      id: 'p2',
      event: 'Will a CRISPR-based therapy for Sickle Cell Anemia get FDA approval this year?',
      outcome: 'Yes',
      shares: 500,
      entryPrice: 0.40,
      currentPrice: 0.32,
      value: 160,
      pnl: -40,
    },
    {
      id: 'p3',
      event: 'Will Port of Shanghai container throughput exceed 4M TEU in July?',
      outcome: 'No',
      shares: 2000,
      entryPrice: 0.70,
      currentPrice: 0.85,
      value: 1700,
      pnl: 300,
    },
  ],
  tradeHistory: [
    {
      id: 't4',
      event: "Will SpaceX's Starship complete an orbital flight by end of Q4?",
      type: 'Buy',
      outcome: 'Yes',
      shares: 1000,
      price: 0.60,
      date: '2024-06-15',
    },
    {
      id: 't5',
      event: 'Will Ethereum transaction fees fall below an average of $1 in Q3?',
      type: 'Sell',
      outcome: 'No',
      shares: 500,
      price: 0.25,
      date: '2024-06-10',
    },
     {
      id: 't6',
      event: 'Will a CRISPR-based therapy for Sickle Cell Anemia get FDA approval this year?',
      type: 'Buy',
      outcome: 'Yes',
      shares: 500,
      price: 0.40,
      date: '2024-06-05',
    },
  ],
};
