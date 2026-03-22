import { MarketCategory, Testimonial, FaqItem, Portfolio } from './types';

export const marketCategories: MarketCategory[] = [
  {
    id: 'crypto',
    title: 'Crypto & Finance',
    description: 'Trade on Bitcoin, Ethereum, and stock indices. Will the Fed cut rates? Predict the next big move.',
    imageId: 'market-crypto',
  },
  {
    id: 'sports',
    title: 'Sports & eSports',
    description: 'Who will win the championship? Predict outcomes for everything from the NBA to major eSports leagues.',
    imageId: 'market-sports',
  },
  {
    id: 'politics',
    title: 'Politics & World Events',
    description: 'From presidential elections to international policy changes, take a position on global happenings.',
    imageId: 'market-politics',
  },
  {
    id: 'science',
    title: 'Science & Technology',
    description: 'Will we achieve AGI by 2030? When will humans land on Mars? Trade on the future of innovation.',
    imageId: 'market-science',
  },
  {
    id: 'entertainment',
    title: 'Movies & Entertainment',
    description: 'Who will win Best Picture? Will the summer blockbuster break box office records? Trade on Hollywood.',
    imageId: 'market-entertainment',
  },
  {
    id: 'culture',
    title: 'Culture & Trends',
    description: 'Trade on viral trends, award show winners, and other cultural milestones before they happen.',
    imageId: 'market-culture',
  },
];

export const testimonials: Testimonial[] = [
  {
    name: 'Alex Johnson',
    handle: '@alexj',
    quote: "Myriad has completely changed how I follow current events. It's engaging, fun, and I've sharpened my forecasting skills. The platform is intuitive and fast.",
    imageId: 'testimonial-1',
  },
  {
    name: 'Samantha Bee',
    handle: '@samanthab',
    quote: "As a data analyst, I love how Myriad aggregates public sentiment into real-time odds. It's a fascinating tool for understanding group intelligence in action.",
    imageId: 'testimonial-2',
  },
  {
    name: 'Crypto Chad',
    handle: '@chad_trades',
    quote: "The crypto and finance markets are super clean and the fees are low. Finally, a prediction market that gets it right. I've made some solid profits here.",
    imageId: 'testimonial-3',
  },
  {
    name: 'Maria Garcia',
    handle: '@mariag',
    quote: "I started with the free points markets to learn the ropes. It was a great way to build confidence before trading with real stakes. Highly recommend for beginners!",
    imageId: 'testimonial-4',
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
    question: "Is this gambling?",
    answer: "While both involve predicting future outcomes, prediction markets are distinct. They are market-based tools for information aggregation, where prices are driven by collective intelligence and research, rather than fixed odds set by a house. Success often relies on skill and analysis."
  },
  {
    question: "How do I profit?",
    answer: "You profit by making accurate predictions. If you buy shares in an outcome that occurs, your shares become worth $1.00 each. Your profit is the difference between this final value and your purchase price, minus a small fee on your net winnings."
  },
  {
    question: "What are 'points' markets?",
    answer: "Points markets are free-to-play markets where you can trade using points instead of real money. It's a great way to learn how prediction markets work, test your strategies, and compete on leaderboards without any financial risk."
  },
  {
    question: "Are there any fees for trading?",
    answer: "We believe in transparency. For our USD₮ markets, we charge a small 2% fee only on your net winnings when a market resolves. There are no fees for trading in points markets, and no fees on deposits or withdrawals."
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
