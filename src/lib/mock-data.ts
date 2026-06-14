export interface ArbitrageOpportunity {
  id: string;
  market: string;
  event: string;
  outcomes: { name: string; price: number; platform: string }[];
  totalCost: number;
  guaranteedProfit: number;
  profitPercent: number;
  volume24h: number;
  liquidity: number;
  expiresAt: string;
  risk: "low" | "medium" | "high";
  status: "active" | "closing" | "expired";
}

export interface Position {
  id: string;
  market: string;
  outcome: string;
  side: "YES" | "NO";
  shares: number;
  avgPrice: number;
  currentPrice: number;
  pnl: number;
  pnlPercent: number;
  invested: number;
  currentValue: number;
}

export interface Trade {
  id: string;
  timestamp: string;
  market: string;
  outcome: string;
  side: "BUY" | "SELL";
  shares: number;
  price: number;
  total: number;
  pnl: number;
  type: "arbitrage" | "directional" | "hedge";
}

export interface MarketData {
  id: string;
  question: string;
  category: string;
  volume24h: number;
  totalVolume: number;
  liquidity: number;
  outcomes: { name: string; price: number; change24h: number }[];
  endDate: string;
  resolved: boolean;
}

export const arbitrageOpportunities: ArbitrageOpportunity[] = [
  {
    id: "arb-001",
    market: "US Presidential Election 2028 — Winner",
    event: "Politics",
    outcomes: [
      { name: "Candidate A", price: 0.42, platform: "Polymarket" },
      { name: "Candidate B", price: 0.38, platform: "Polymarket" },
      { name: "Candidate C", price: 0.12, platform: "Polymarket" },
    ],
    totalCost: 0.92,
    guaranteedProfit: 0.08,
    profitPercent: 8.7,
    volume24h: 2450000,
    liquidity: 8900000,
    expiresAt: "2028-11-05",
    risk: "low",
    status: "active",
  },
  {
    id: "arb-002",
    market: "Bitcoin > $150K by Dec 2026",
    event: "Crypto",
    outcomes: [
      { name: "Yes", price: 0.35, platform: "Polymarket" },
      { name: "No", price: 0.58, platform: "Polymarket" },
    ],
    totalCost: 0.93,
    guaranteedProfit: 0.07,
    profitPercent: 7.53,
    volume24h: 1800000,
    liquidity: 5400000,
    expiresAt: "2026-12-31",
    risk: "low",
    status: "active",
  },
  {
    id: "arb-003",
    market: "Fed Rate Decision — June 2026",
    event: "Economics",
    outcomes: [
      { name: "Cut 25bps", price: 0.45, platform: "Polymarket" },
      { name: "Hold", price: 0.40, platform: "Polymarket" },
      { name: "Hike 25bps", price: 0.08, platform: "Polymarket" },
    ],
    totalCost: 0.93,
    guaranteedProfit: 0.07,
    profitPercent: 7.53,
    volume24h: 3200000,
    liquidity: 12000000,
    expiresAt: "2026-06-18",
    risk: "low",
    status: "active",
  },
  {
    id: "arb-004",
    market: "Champions League Winner 2026-27",
    event: "Sports",
    outcomes: [
      { name: "Real Madrid", price: 0.22, platform: "Polymarket" },
      { name: "Man City", price: 0.18, platform: "Polymarket" },
      { name: "Bayern", price: 0.15, platform: "Polymarket" },
      { name: "Arsenal", price: 0.14, platform: "Polymarket" },
      { name: "Others", price: 0.22, platform: "Polymarket" },
    ],
    totalCost: 0.91,
    guaranteedProfit: 0.09,
    profitPercent: 9.89,
    volume24h: 980000,
    liquidity: 3200000,
    expiresAt: "2027-06-01",
    risk: "low",
    status: "active",
  },
  {
    id: "arb-005",
    market: "Ethereum ETF Approval Before 2027",
    event: "Crypto",
    outcomes: [
      { name: "Yes", price: 0.72, platform: "Polymarket" },
      { name: "No", price: 0.22, platform: "Polymarket" },
    ],
    totalCost: 0.94,
    guaranteedProfit: 0.06,
    profitPercent: 6.38,
    volume24h: 1200000,
    liquidity: 4100000,
    expiresAt: "2027-01-01",
    risk: "medium",
    status: "active",
  },
  {
    id: "arb-006",
    market: "AI Model Passes Bar Exam 2026",
    event: "Technology",
    outcomes: [
      { name: "Yes", price: 0.85, platform: "Polymarket" },
      { name: "No", price: 0.09, platform: "Polymarket" },
    ],
    totalCost: 0.94,
    guaranteedProfit: 0.06,
    profitPercent: 6.38,
    volume24h: 560000,
    liquidity: 1800000,
    expiresAt: "2026-12-31",
    risk: "medium",
    status: "active",
  },
  {
    id: "arb-007",
    market: "Gold > $3000/oz by Sept 2026",
    event: "Commodities",
    outcomes: [
      { name: "Yes", price: 0.52, platform: "Polymarket" },
      { name: "No", price: 0.41, platform: "Polymarket" },
    ],
    totalCost: 0.93,
    guaranteedProfit: 0.07,
    profitPercent: 7.53,
    volume24h: 890000,
    liquidity: 2900000,
    expiresAt: "2026-09-30",
    risk: "low",
    status: "active",
  },
  {
    id: "arb-008",
    market: "SpaceX Mars Landing Before 2030",
    event: "Science",
    outcomes: [
      { name: "Yes", price: 0.15, platform: "Polymarket" },
      { name: "No", price: 0.78, platform: "Polymarket" },
    ],
    totalCost: 0.93,
    guaranteedProfit: 0.07,
    profitPercent: 7.53,
    volume24h: 420000,
    liquidity: 1500000,
    expiresAt: "2030-01-01",
    risk: "medium",
    status: "active",
  },
];

export const positions: Position[] = [
  { id: "pos-1", market: "US Presidential Election 2028", outcome: "Candidate A", side: "YES", shares: 2500, avgPrice: 0.42, currentPrice: 0.45, pnl: 75, pnlPercent: 7.14, invested: 1050, currentValue: 1125 },
  { id: "pos-2", market: "US Presidential Election 2028", outcome: "Candidate B", side: "YES", shares: 2500, avgPrice: 0.38, currentPrice: 0.36, pnl: -50, pnlPercent: -5.26, invested: 950, currentValue: 900 },
  { id: "pos-3", market: "Bitcoin > $150K by Dec 2026", outcome: "Yes", side: "YES", shares: 3000, avgPrice: 0.35, currentPrice: 0.38, pnl: 90, pnlPercent: 8.57, invested: 1050, currentValue: 1140 },
  { id: "pos-4", market: "Bitcoin > $150K by Dec 2026", outcome: "No", side: "YES", shares: 3000, avgPrice: 0.58, currentPrice: 0.55, pnl: -90, pnlPercent: -5.17, invested: 1740, currentValue: 1650 },
  { id: "pos-5", market: "Fed Rate Decision — June 2026", outcome: "Cut 25bps", side: "YES", shares: 5000, avgPrice: 0.45, currentPrice: 0.48, pnl: 150, pnlPercent: 6.67, invested: 2250, currentValue: 2400 },
  { id: "pos-6", market: "Gold > $3000/oz by Sept 2026", outcome: "Yes", side: "YES", shares: 2000, avgPrice: 0.52, currentPrice: 0.55, pnl: 60, pnlPercent: 5.77, invested: 1040, currentValue: 1100 },
];

export const recentTrades: Trade[] = [
  { id: "t-1", timestamp: "2026-06-14T14:22:00Z", market: "US Presidential Election 2028", outcome: "Candidate A YES", side: "BUY", shares: 500, price: 0.42, total: 210, pnl: 15, type: "arbitrage" },
  { id: "t-2", timestamp: "2026-06-14T14:22:01Z", market: "US Presidential Election 2028", outcome: "Candidate B YES", side: "BUY", shares: 500, price: 0.38, total: 190, pnl: 10, type: "arbitrage" },
  { id: "t-3", timestamp: "2026-06-14T13:45:00Z", market: "Bitcoin > $150K by Dec 2026", outcome: "Yes", side: "BUY", shares: 1000, price: 0.35, total: 350, pnl: 30, type: "arbitrage" },
  { id: "t-4", timestamp: "2026-06-14T13:45:01Z", market: "Bitcoin > $150K by Dec 2026", outcome: "No", side: "BUY", shares: 1000, price: 0.58, total: 580, pnl: -30, type: "arbitrage" },
  { id: "t-5", timestamp: "2026-06-14T12:10:00Z", market: "Fed Rate Decision", outcome: "Cut 25bps", side: "BUY", shares: 2000, price: 0.45, total: 900, pnl: 60, type: "directional" },
  { id: "t-6", timestamp: "2026-06-14T11:30:00Z", market: "Gold > $3000/oz", outcome: "Yes", side: "BUY", shares: 1000, price: 0.52, total: 520, pnl: 30, type: "directional" },
  { id: "t-7", timestamp: "2026-06-13T22:15:00Z", market: "Champions League Winner", outcome: "Real Madrid", side: "SELL", shares: 500, price: 0.24, total: 120, pnl: 10, type: "hedge" },
  { id: "t-8", timestamp: "2026-06-13T18:40:00Z", market: "Ethereum ETF", outcome: "Yes", side: "BUY", shares: 800, price: 0.72, total: 576, pnl: -16, type: "directional" },
];

export const markets: MarketData[] = [
  { id: "m-1", question: "Will Bitcoin exceed $150,000 by Dec 2026?", category: "Crypto", volume24h: 1800000, totalVolume: 45000000, liquidity: 5400000, outcomes: [{ name: "Yes", price: 0.38, change24h: 3.2 }, { name: "No", price: 0.55, change24h: -2.1 }], endDate: "2026-12-31", resolved: false },
  { id: "m-2", question: "US Presidential Election 2028 Winner", category: "Politics", volume24h: 2450000, totalVolume: 120000000, liquidity: 8900000, outcomes: [{ name: "Candidate A", price: 0.45, change24h: 1.5 }, { name: "Candidate B", price: 0.36, change24h: -1.2 }, { name: "Candidate C", price: 0.12, change24h: 0.8 }], endDate: "2028-11-05", resolved: false },
  { id: "m-3", question: "Fed Rate Decision — June 2026", category: "Economics", volume24h: 3200000, totalVolume: 85000000, liquidity: 12000000, outcomes: [{ name: "Cut 25bps", price: 0.48, change24h: 5.2 }, { name: "Hold", price: 0.38, change24h: -3.1 }, { name: "Hike 25bps", price: 0.08, change24h: -1.5 }], endDate: "2026-06-18", resolved: false },
  { id: "m-4", question: "Will Gold exceed $3000/oz by Sept 2026?", category: "Commodities", volume24h: 890000, totalVolume: 22000000, liquidity: 2900000, outcomes: [{ name: "Yes", price: 0.55, change24h: 2.8 }, { name: "No", price: 0.41, change24h: -2.0 }], endDate: "2026-09-30", resolved: false },
  { id: "m-5", question: "Champions League Winner 2026-27", category: "Sports", volume24h: 980000, totalVolume: 35000000, liquidity: 3200000, outcomes: [{ name: "Real Madrid", price: 0.22, change24h: 0.5 }, { name: "Man City", price: 0.18, change24h: -0.8 }, { name: "Bayern", price: 0.15, change24h: 1.2 }, { name: "Arsenal", price: 0.14, change24h: 0.3 }], endDate: "2027-06-01", resolved: false },
  { id: "m-6", question: "Ethereum Spot ETF Approval Before 2027", category: "Crypto", volume24h: 1200000, totalVolume: 38000000, liquidity: 4100000, outcomes: [{ name: "Yes", price: 0.72, change24h: 1.1 }, { name: "No", price: 0.22, change24h: -0.9 }], endDate: "2027-01-01", resolved: false },
];

export const portfolioStats = {
  totalValue: 28450,
  totalInvested: 25800,
  totalPnl: 2650,
  totalPnlPercent: 10.27,
  dayPnl: 345,
  dayPnlPercent: 1.23,
  weekPnl: 1250,
  weekPnlPercent: 4.59,
  winRate: 72.5,
  avgProfit: 6.8,
  maxDrawdown: 4.2,
  sharpeRatio: 2.15,
  totalTrades: 156,
  activeBots: 3,
  activeArbitrages: 8,
  bankroll: 50000,
};

export const equityCurve = [
  { date: "Jun 1", value: 25000 },
  { date: "Jun 2", value: 25120 },
  { date: "Jun 3", value: 25350 },
  { date: "Jun 4", value: 25100 },
  { date: "Jun 5", value: 25580 },
  { date: "Jun 6", value: 25900 },
  { date: "Jun 7", value: 25750 },
  { date: "Jun 8", value: 26200 },
  { date: "Jun 9", value: 26450 },
  { date: "Jun 10", value: 26800 },
  { date: "Jun 11", value: 27100 },
  { date: "Jun 12", value: 27500 },
  { date: "Jun 13", value: 27900 },
  { date: "Jun 14", value: 28450 },
];

export const dailyPnl = [
  { date: "Jun 1", pnl: 120 },
  { date: "Jun 2", pnl: 230 },
  { date: "Jun 3", pnl: -250 },
  { date: "Jun 4", pnl: 480 },
  { date: "Jun 5", pnl: 320 },
  { date: "Jun 6", pnl: -150 },
  { date: "Jun 7", pnl: 450 },
  { date: "Jun 8", pnl: 250 },
  { date: "Jun 9", pnl: 350 },
  { date: "Jun 10", pnl: 300 },
  { date: "Jun 11", pnl: 400 },
  { date: "Jun 12", pnl: 400 },
  { date: "Jun 13", pnl: 345 },
  { date: "Jun 14", pnl: 205 },
];

export const categoryBreakdown = [
  { name: "Politics", value: 35 },
  { name: "Crypto", value: 28 },
  { name: "Economics", value: 20 },
  { name: "Sports", value: 10 },
  { name: "Other", value: 7 },
];
