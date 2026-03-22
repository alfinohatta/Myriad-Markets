import { MarketCategory, Testimonial, FaqItem, Portfolio } from './types';

export const marketCategories: MarketCategory[] = [
  {
    id: 'market-geopolitics',
    title: 'Geopolitical Futures',
    description: 'Trade on election outcomes, international treaties, and shifts in global power dynamics.',
    imageId: 'market-geopolitics',
  },
  {
    id: 'market-entertainment',
    title: 'Entertainment & Culture',
    description: 'Predict box office hits, music award winners, and viral social media trends.',
    imageId: 'market-entertainment',
  },
  {
    id: 'market-environment',
    title: 'Climate & Environment',
    description: 'Forecast carbon emission levels, adoption rates of green technology, and the impact of climate policies.',
    imageId: 'market-environment',
  },
  {
    id: 'market-science',
    title: 'Scientific Discovery',
    description: 'Bet on major breakthroughs in physics, medicine, and space exploration.',
    imageId: 'market-science',
  },
  {
    id: 'market-economy',
    title: 'Economic Indicators',
    description: 'Trade on future interest rates, inflation reports, and GDP growth forecasts from major economies.',
    imageId: 'market-economy',
  },
  {
    id: 'market-tech',
    title: 'Technology & Innovation',
    description: 'Predict the next disruptive technology, from quantum computing milestones to AI advancements.',
    imageId: 'market-tech',
  },
];

export const testimonials: Testimonial[] = [
  {
    name: 'Jian L.',
    handle: 'Macro Hedge Fund Analyst',
    quote: "The economic indicator markets are a phenomenal tool for gauging real-time sentiment. It's become an essential part of my daily analysis toolkit.",
    imageId: 'testimonial-13',
  },
  {
    name: 'Isabelle R.',
    handle: 'Film Producer',
    quote: "I love the entertainment markets! It's a fun, engaging way to see what people are truly excited about. I've even used it to gut-check some of my own projects.",
    imageId: 'testimonial-14',
  },
  {
    name: 'Dr. Anya Sharma',
    handle: 'Climate Scientist',
    quote: "Myriad provides a fascinating look into public and expert perception of climate change progress. The data is surprisingly robust and often sparks new ideas for my own research.",
    imageId: 'testimonial-15',
  },
  {
    name: 'Marcus Cole',
    handle: 'Tech Futurist',
    quote: "This platform is the closest thing we have to a crystal ball for technological trends. The quality of discussion and the accuracy of the markets are top-notch.",
    imageId: 'testimonial-16',
  },
];

export const faqData: FaqItem[] = [
  {
    question: "How do you ensure market integrity and prevent manipulation?",
    answer: "We employ a multi-layered approach, including algorithmic monitoring for unusual trading patterns, volume-based position limits, and a reputation system for traders. Our resolution process is transparent and based on pre-determined, unimpeachable sources."
  },
  {
    question: "Can I create my own prediction market?",
    answer: "We are currently testing a user-generated markets feature with a select group of high-reputation users. We plan to roll this out to the wider community in the future, with strict guidelines to ensure market quality and resolvability."
  },
  {
    question: "What is the 'wisdom of the crowd' and how does it apply here?",
    answer: "The 'wisdom of the crowd' is the idea that the average prediction from a large, diverse group of people is often more accurate than that of any individual expert. Our platform harnesses this by aggregating the forecasts of thousands of users into a single, real-time probability."
  },
  {
    question: "What are 'Points' markets vs 'USD₮' markets?",
    answer: "Points markets use a non-monetary currency for you to practice and compete on leaderboards without financial risk. USD₮ (Tether) markets are real-money markets where your profits and losses have tangible value."
  },
  {
    question: "How are fees calculated?",
    answer: "We charge a 2% fee only on your net winnings when you close a position or when a market resolves. There are no fees for trading, depositing, or withdrawing funds. If you lose on a trade, you pay no fees."
  }
];

export const userPortfolio: Portfolio = {
  totalValue: 42150.75,
  totalPnl: 12150.75,
  pnlPercentage: 40.5,
  openPositions: [
    {
      id: 'p1',
      event: "Will the US Federal Reserve cut interest rates in the next meeting?",
      outcome: 'Yes',
      shares: 1500,
      entryPrice: 0.30,
      currentPrice: 0.45,
      value: 675,
      pnl: 225,
    },
    {
      id: 'p2',
      event: "Will 'Dune: Part Three' gross over $1 billion worldwide?",
      outcome: 'Yes',
      shares: 1000,
      entryPrice: 0.70,
      currentPrice: 0.82,
      value: 820,
      pnl: 120,
    },
    {
      id: 'p3',
      event: 'Will global carbon emissions from energy production decrease year-over-year?',
      outcome: 'No',
      shares: 2000,
      entryPrice: 0.65,
      currentPrice: 0.55,
      value: 1100,
      pnl: -200,
    },
  ],
  tradeHistory: [
    {
      id: 't4',
      event: "Will the US Federal Reserve cut interest rates in the next meeting?",
      type: 'Buy',
      outcome: 'Yes',
      shares: 1500,
      price: 0.30,
      date: '2024-07-01',
    },
    {
      id: 't5',
      event: "Will 'Dune: Part Three' gross over $1 billion worldwide?",
      type: 'Buy',
      outcome: 'Yes',
      shares: 1000,
      price: 0.70,
      date: '2024-06-28',
    },
     {
      id: 't6',
      event: 'Will global carbon emissions from energy production decrease year-over-year?',
      type: 'Sell',
      outcome: 'No',
      shares: 2000,
      price: 0.65,
      date: '2024-06-25',
    },
  ],
};
