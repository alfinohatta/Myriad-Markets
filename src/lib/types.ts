export type NavItem = {
  title: string;
  href: string;
  disabled?: boolean;
};

export type MainNavItem = NavItem;

export type SiteConfig = {
  name: string;
  description: string;
  url: string;
  ogImage: string;
  links: {
    twitter: string;
    github: string;
  };
  mainNav: MainNavItem[];
};

export type MarketCategory = {
  id: string;
  title: string;
  description: string;
  imageId: string;
};

export type Testimonial = {
  name: string;
  handle: string;
  quote: string;
  imageId: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type Position = {
  id: string;
  event: string;
  outcome: 'Yes' | 'No';
  shares: number;
  entryPrice: number;
  currentPrice: number;
  value: number;
  pnl: number;
};

export type Trade = {
  id: string;
  event: string;
  type: 'Buy' | 'Sell';
  outcome: 'Yes' | 'No';
  shares: number;
  price: number;
  date: string;
};

export type Portfolio = {
  totalValue: number;
  totalPnl: number;
  pnlPercentage: number;
  openPositions: Position[];
  tradeHistory: Trade[];
};

export type Partner = {
  id: string;
  name: string;
  imageId: string;
};
