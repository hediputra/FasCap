export interface Coin {
  id: string;
  symbol: string;
  name: string;
  price: number;
  marketCap: number;
  volume24h: number;
  circulatingSupply: number;
  maxSupply: number;
  change1h: number;
  change24h: number;
  change7d: number;
  rank: number;
  listedAt: string;
  categories: string[];
  technicalData: {
    rsi: number;
    macd: number;
    ma50: number;
    ma200: number;
    bollingerUpper: number;
    bollingerLower: number;
    support: number;
    resistance: number;
    fibonacciLevels: {
      "0.236": number;
      "0.382": number;
      "0.5": number;
      "0.618": number;
    };
  };
  onChainData: {
    exchangeFlow: number; // Positive is inflow (bearish), negative is outflow (bullish)
    activeAddresses: number;
    whaleTransactions: number;
  };
  socialData: {
    twitterSentiment: number; // -1 to 1
    redditMentions: number;
    githubCommits: number;
    communityGrowth: number; // %
  };
}

export interface PortfolioItem {
  id: string;
  coinSymbol: string;
  amount: number;
  purchasePrice: number;
  purchaseDate: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  content: string;
  summary?: string;
  source: string;
  url: string;
  publishedAt: string;
  sentiment: "Positive" | "Negative" | "Neutral";
  sentimentScore: number; // -1 to 1
  relatedCoins: string[]; // Symbol array
  category: "Regulation" | "Technology" | "Adoption" | "Market" | "Whales";
  impactScore: number; // 1-10
}

export interface AIRecommendation {
  coinSymbol: string;
  action: "BUY" | "SELL" | "HOLD";
  confidenceScore: number; // 0-100
  reasons: string[];
  detailedAnalysis: string;
  analyzedAt: string;
}

export interface ChartPoint {
  time: string;
  price: number;
  volume: number;
}
