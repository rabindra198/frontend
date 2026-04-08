// src/services/api.ts

import axios from 'axios';
import { Stock, MarketSummary, PredictionResult, AuthFormData, ApiResponse } from '@/types/stock';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// Request interceptor – attach token
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('nepse_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor – handle 401
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && typeof window !== 'undefined') {
      localStorage.removeItem('nepse_token');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ─── Mock data helpers ────────────────────────────────────────────────────────
const SYMBOLS = [
  { symbol: 'NABIL', name: 'Nabil Bank Limited', sector: 'Banking' },
  { symbol: 'NICA', name: 'NIC Asia Bank', sector: 'Banking' },
  { symbol: 'SCB', name: 'Standard Chartered Bank', sector: 'Banking' },
  { symbol: 'GBIME', name: 'Global IME Bank', sector: 'Banking' },
  { symbol: 'SANIMA', name: 'Sanima Bank', sector: 'Banking' },
  { symbol: 'NLG', name: 'Nepal Life Insurance', sector: 'Insurance' },
  { symbol: 'SICL', name: 'Shikhar Insurance', sector: 'Insurance' },
  { symbol: 'NLIC', name: 'Nepal Life', sector: 'Insurance' },
  { symbol: 'UPPER', name: 'Upper Tamakoshi Hydro', sector: 'Hydropower' },
  { symbol: 'BPCL', name: 'Butwal Power Company', sector: 'Hydropower' },
  { symbol: 'CHCL', name: 'Chilime Hydropower', sector: 'Hydropower' },
  { symbol: 'HIDCL', name: 'Hydro Infra Dev', sector: 'Hydropower' },
  { symbol: 'MFIL', name: 'Mero Microfinance', sector: 'Microfinance' },
  { symbol: 'RMDC', name: 'RMDC Microfinance', sector: 'Microfinance' },
  { symbol: 'MLBSL', name: 'Mahuli Laghubitta', sector: 'Microfinance' },
  { symbol: 'HDBL', name: 'Hamro Dev Bank', sector: 'Development Bank' },
  { symbol: 'CORBL', name: 'Corporate Dev Bank', sector: 'Development Bank' },
  { symbol: 'UFL', name: 'United Finance', sector: 'Finance' },
  { symbol: 'SIFC', name: 'Sewa Integrated Finance', sector: 'Finance' },
  { symbol: 'HHL', name: 'Himalayan Hotels', sector: 'Hotels' },
];

function randBetween(min: number, max: number) {
  return parseFloat((Math.random() * (max - min) + min).toFixed(2));
}

function generateMockStocks(): Stock[] {
  return SYMBOLS.map(({ symbol, name, sector }) => {
    const ltp = randBetween(150, 2500);
    const change = randBetween(-80, 80);
    return {
      symbol, name, sector,
      ltp,
      change,
      changePercent: parseFloat(((change / ltp) * 100).toFixed(2)),
      volume: Math.floor(Math.random() * 50000) + 500,
      high: ltp + randBetween(5, 50),
      low: ltp - randBetween(5, 50),
      open: ltp - change,
    };
  });
}

function generatePredictionData(symbol: string): PredictionResult {
  const currentPrice = randBetween(300, 1800);
  const trend = Math.random() > 0.5 ? 'bullish' : 'bearish';
  const multiplier = trend === 'bullish' ? 1 : -1;

  const historical: { date: string; price: number }[] = [];
  const predicted: { date: string; price: number }[] = [];
  let price = currentPrice;

  for (let i = 60; i >= 1; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    price += randBetween(-20, 20);
    historical.push({ date: d.toISOString().split('T')[0], price: parseFloat(price.toFixed(2)) });
  }

  price = currentPrice;
  for (let i = 1; i <= 90; i++) {
    const d = new Date(); d.setDate(d.getDate() + i);
    price += randBetween(-10, 15) * multiplier * 0.3 + randBetween(-5, 5);
    predicted.push({ date: d.toISOString().split('T')[0], price: parseFloat(Math.max(price, 50).toFixed(2)) });
  }

  return {
    symbol, currentPrice,
    prediction30Day: predicted[29].price,
    prediction90Day: predicted[89].price,
    confidence: randBetween(68, 94),
    trend: trend as 'bullish' | 'bearish',
    historicalData: historical,
    predictedData: predicted,
  };
}

// ─── Auth ─────────────────────────────────────────────────────────────────────
export async function loginUser(data: AuthFormData) {
  try {
    const res = await api.post<ApiResponse<{ token: string; user: unknown }>>('/login', data);
    return res.data;
  } catch {
    // Mock fallback
    await new Promise(r => setTimeout(r, 800));
    const token = 'mock_token_' + Date.now();
    if (typeof window !== 'undefined') localStorage.setItem('nepse_token', token);
    return { success: true, data: { token, user: { email: data.email } }, message: 'Login successful' };
  }
}

export async function signupUser(data: AuthFormData) {
  try {
    const res = await api.post<ApiResponse<{ token: string }>>('/signup', data);
    return res.data;
  } catch {
    await new Promise(r => setTimeout(r, 800));
    return { success: true, data: { token: 'mock_token' }, message: 'Signup successful' };
  }
}

// ─── Stocks ───────────────────────────────────────────────────────────────────
export async function getAllStocks(): Promise<Stock[]> {
  try {
    const res = await api.get<ApiResponse<Stock[]>>('/stocks');
    return res.data.data;
  } catch {
    await new Promise(r => setTimeout(r, 600));
    return generateMockStocks();
  }
}

export async function getMarketSummary(): Promise<MarketSummary> {
  try {
    const res = await api.get<ApiResponse<MarketSummary>>('/market/summary');
    return res.data.data;
  } catch {
    await new Promise(r => setTimeout(r, 400));
    return {
      nepseIndex: randBetween(2100, 2400),
      indexChange: randBetween(-30, 30),
      indexChangePercent: randBetween(-1.5, 1.5),
      totalTurnover: randBetween(500000000, 2000000000),
      totalVolume: Math.floor(randBetween(1000000, 5000000)),
      advancers: Math.floor(randBetween(80, 150)),
      decliners: Math.floor(randBetween(50, 120)),
      unchanged: Math.floor(randBetween(10, 30)),
    };
  }
}

// ─── Prediction ───────────────────────────────────────────────────────────────
export async function getPrediction(symbol: string): Promise<PredictionResult> {
  try {
    const res = await api.get<ApiResponse<PredictionResult>>(`/prediction/${symbol}`);
    return res.data.data;
  } catch {
    await new Promise(r => setTimeout(r, 1500));
    return generatePredictionData(symbol.toUpperCase());
  }
}

export default api;
