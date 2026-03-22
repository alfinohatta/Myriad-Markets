import { MarketCategory, Testimonial, FaqItem, Portfolio } from './types';

export const marketCategories: MarketCategory[] = [
  {
    id: 'crypto',
    title: 'Crypto',
    description: 'Trade on the future price of Bitcoin, Ethereum, and other digital assets.',
    imageId: 'market-crypto',
  },
  {
    id: 'sports',
    title: 'Sports',
    description: 'Predict the winners of major league games, tournaments, and championships.',
    imageId: 'market-sports',
  },
  {
    id: 'politics',
    title: 'Politics',
    description: 'Take a position on election outcomes and key political events worldwide.',
    imageId: 'market-politics',
  },
  {
    id: 'economy',
    title: 'Economy',
    description: 'Forecast economic indicators like inflation rates, GDP growth, and more.',
    imageId: 'market-economy',
  },
  {
    id: 'gaming',
    title: 'Gaming',
    description: 'Predict outcomes of major e-sports tournaments and gaming events.',
    imageId: 'market-gaming',
  },
  {
    id: 'culture',
    title: 'Culture',
    description: 'Trade on trends, award show winners, and other cultural milestones.',
    imageId: 'market-culture',
  },
];

export const testimonials: Testimonial[] = [
  {
    name: 'Alex Johnson',
    handle: '@alexj',
    quote: 'Myriad has completely changed how I follow current events. It\'s engaging, fun, and I\'ve sharpened my forecasting skills. The AI insights are a game-changer!',
    imageId: 'testimonial-1',
  },
  {
    name: 'Samantha Bee',
    handle: '@samanthab',
    quote: 'As a data analyst, I love how Myriad aggregates public sentiment into real-time odds. It\'s a fascinating tool for understanding the world.',
    imageId: 'testimonial-2',
  },
  {
    name: 'Crypto Chad',
    handle: '@chad_trades',
    quote: 'The crypto markets are super clean and the fees are low. Finally, a prediction market that gets it right. I\'ve made some solid profits here.',
    imageId: 'testimonial-3',
  },
];

export const faqData: FaqItem[] = [
  {
    question: "What is a prediction market?",
    answer: "A prediction market is a marketplace where people can trade contracts based on the outcomes of future events. The market prices of these contracts can be interpreted as the collective prediction of the crowd about the probability of an event occurring."
  },
  {
    question: "How are the odds determined?",
    answer: "The odds, or prices of prediction shares, are determined by supply and demand. As more users buy shares for a particular outcome, its price increases, reflecting a higher perceived probability of that outcome occurring. Prices range from $0.01 to $0.99, corresponding to a 1% to 99% probability."
  },
  {
    question: "Is Myriad Markets available in my jurisdiction?",
    answer: "Myriad offers both points-based (play money) and USD₮-based markets. The availability of USD₮ markets depends on your local regulations. Points-based markets are available globally for users to practice and compete."
  },
  {
    question: "How do I profit?",
    answer: "You profit by correctly predicting the outcome of an event. If you buy shares in an outcome that happens, your shares resolve to $1.00 each. If you buy shares in an outcome that doesn't happen, they resolve to $0. Your profit is the difference between what you paid for your shares and their final value."
  }
];

export const userPortfolio: Portfolio = {
  totalValue: 12540.50,
  totalPnl: 1540.50,
  pnlPercentage: 14.0,
  openPositions: [
    {
      id: '1',
      event: 'Will BTC be > $70k on July 1?',
      outcome: 'Yes',
      shares: 100,
      entryPrice: 0.65,
      currentPrice: 0.72,
      value: 72,
      pnl: 7,
    },
    {
      id: '2',
      event: 'Will the Lakers win their next game?',
      outcome: 'Yes',
      shares: 250,
      entryPrice: 0.40,
      currentPrice: 0.35,
      value: 87.5,
      pnl: -12.5,
    },
    {
      id: '3',
      event: 'Will the next US President be from the Democratic Party?',
      outcome: 'No',
      shares: 500,
      entryPrice: 0.52,
      currentPrice: 0.58,
      value: 290,
      pnl: 30,
    },
  ],
  tradeHistory: [
    {
      id: 't1',
      event: 'Will BTC be > $70k on July 1?',
      type: 'Buy',
      outcome: 'Yes',
      shares: 100,
      price: 0.65,
      date: '2024-05-20',
    },
    {
      id: 't2',
      event: 'Will ETH be > $4k on July 1?',
      type: 'Sell',
      outcome: 'Yes',
      shares: 50,
      price: 0.80,
      date: '2024-05-19',
    },
     {
      id: 't3',
      event: 'Will the Lakers win their next game?',
      type: 'Buy',
      outcome: 'Yes',
      shares: 250,
      price: 0.40,
      date: '2024-05-18',
    },
  ],
};
