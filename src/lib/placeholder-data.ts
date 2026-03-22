import { MarketCategory, Testimonial, FaqItem, Portfolio } from './types';

export const marketCategories: MarketCategory[] = [
  {
    id: 'economics',
    title: 'Global Economics',
    description: 'From inflation rates to GDP growth, trade on macroeconomic indicators that shape the world.',
    imageId: 'market-economics',
  },
  {
    id: 'tech',
    title: 'Cutting-Edge Technology',
    description: 'Will quantum computing be viable by 2030? When will we see flying cars? Bet on the next leap forward.',
    imageId: 'market-tech',
  },
  {
    id: 'environment',
    title: 'Environmental Milestones',
    description: 'Trade on carbon emission targets, renewable energy adoption, and global climate change policies.',
    imageId: 'market-environment',
  },
  {
    id: 'boxoffice',
    title: 'Box Office Futures',
    description: 'Predict which upcoming blockbuster will smash records and top the international box office charts.',
    imageId: 'market-boxoffice',
  },
  {
    id: 'geopolitics',
    title: 'Geopolitical Hotspots',
    description: 'Trade on election results in emerging democracies and shifts in international relations.',
    imageId: 'market-geopolitics',
  },
  {
    id: 'celebrity',
    title: 'Celebrity & Culture',
    description: 'Will a major celebrity launch a new product line? Predict the next big trend in pop culture.',
    imageId: 'market-celebrity',
  },
];

export const testimonials: Testimonial[] = [
  {
    name: 'Emily R.',
    handle: 'Quant Trader',
    quote: "The API access is a game-changer. I can run my own models against the market data, giving me a real edge. The liquidity is surprisingly good for a new platform.",
    imageId: 'testimonial-5',
  },
  {
    name: 'David Chen',
    handle: 'Policy Advisor',
    quote: "Myriad is an invaluable tool for gauging public sentiment on political issues. It's often more accurate than traditional polls. A must-have for anyone in my field.",
    imageId: 'testimonial-6',
  },
  {
    name: 'Jasmine K.',
    handle: 'eSports Analyst',
    quote: "I live and breathe eSports. Being able to trade on match outcomes and tournament winners makes watching even more exciting. The community here is great too.",
    imageId: 'testimonial-7',
  },
  {
    name: 'Ben "The Oracle" Miller',
    handle: 'Pro Forecaster',
    quote: "I've been on every prediction platform out there. Myriad's UI is the slickest, and the market variety keeps me coming back. I've had some of my most profitable calls here.",
    imageId: 'testimonial-8',
  },
];

export const faqData: FaqItem[] = [
  {
    question: "What is a prediction market?",
    answer: "A prediction market is a platform where you can trade on the outcomes of future events. The prices of contracts reflect the market's collective belief about the likelihood of an event, offering a unique form of 'crowd-sourced' forecasting."
  },
  {
    question: "How are the odds determined?",
    answer: "Odds are determined by user trading. If many people buy 'Yes' shares for an event, the price of 'Yes' shares goes up, indicating a higher perceived probability. Prices dynamically update in real-time based on market activity, ranging from $0.01 to $0.99."
  },
  {
    question: "What happens if an event is canceled or becomes ambiguous?",
    answer: "Our dedicated resolutions team carefully reviews each market. If an event's terms become impossible to resolve cleanly, the market may be voided, and all trades are returned to users."
  },
  {
    question: "Can I create my own markets?",
    answer: "Not yet, but this is a high-priority feature on our roadmap! We plan to introduce a user-generated markets (UGM) system that allows vetted users to propose and create new markets."
  },
  {
    question: "How do you ensure market integrity?",
    answer: "We have strict anti-manipulation policies and monitoring systems. Our resolution process is transparent and relies on predefined, objective data sources to ensure fairness."
  },
  {
    question: "What is 'liquidity' and why does it matter?",
    answer: "Liquidity refers to the ease with which you can buy or sell shares without affecting the market price. Higher liquidity means you can execute larger trades more efficiently. We incentivize liquidity providers to ensure a healthy trading environment."
  }
];

export const userPortfolio: Portfolio = {
  totalValue: 25820.75,
  totalPnl: 5820.75,
  pnlPercentage: 29.1,
  openPositions: [
    {
      id: 'p1',
      event: 'Will global oil price exceed $100/barrel in Q3?',
      outcome: 'Yes',
      shares: 500,
      entryPrice: 0.30,
      currentPrice: 0.45,
      value: 225,
      pnl: 75,
    },
    {
      id: 'p2',
      event: 'Will a new AI model achieve human-level text generation this year?',
      outcome: 'No',
      shares: 1000,
      entryPrice: 0.80,
      currentPrice: 0.65,
      value: 650,
      pnl: -150,
    },
    {
      id: 'p3',
      event: 'Will the next FIFA World Cup host be from South America?',
      outcome: 'Yes',
      shares: 200,
      entryPrice: 0.15,
      currentPrice: 0.22,
      value: 44,
      pnl: 14,
    },
  ],
  tradeHistory: [
    {
      id: 't4',
      event: 'Will global oil price exceed $100/barrel in Q3?',
      type: 'Buy',
      outcome: 'Yes',
      shares: 500,
      price: 0.30,
      date: '2024-06-01',
    },
    {
      id: 't5',
      event: 'Will inflation in the US be below 3% by year end?',
      type: 'Sell',
      outcome: 'Yes',
      shares: 300,
      price: 0.60,
      date: '2024-05-28',
    },
     {
      id: 't6',
      event: 'Will a new AI model achieve human-level text generation this year?',
      type: 'Buy',
      outcome: 'No',
      shares: 1000,
      price: 0.80,
      date: '2024-05-25',
    },
  ],
};
