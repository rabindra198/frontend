// src/types/stock.ts

export interface Stock {
  symbol: string;
  name: string;
  ltp: number;
  change: number;
  changePercent: number;
  volume: number;
  high: number;
  low: number;
  open: number;
  sector: string;
}

export interface MarketSummary {
  nepseIndex: number;
  indexChange: number;
  indexChangePercent: number;
  totalTurnover: number;
  totalVolume: number;
  advancers: number;
  decliners: number;
  unchanged: number;
}

export interface PredictionResult {
  symbol: string;
  currentPrice: number;
  prediction30Day: number;
  prediction90Day: number;
  confidence: number;
  trend: 'bullish' | 'bearish' | 'neutral';
  historicalData: { date: string; price: number }[];
  predictedData: { date: string; price: number }[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  subscriptionPlan: 'free' | 'premium';
  subscriptionExpiry?: string;
  avatar?: string;
}

export interface AuthFormData {
  name?: string;
  email: string;
  password: string;
  confirmPassword?: string;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export type Sector =
  | 'All'
  | 'Banking'
  | 'Development Bank'
  | 'Finance'
  | 'Insurance'
  | 'Microfinance'
  | 'Hydropower'
  | 'Manufacturing'
  | 'Hotels'
  | 'Others';
