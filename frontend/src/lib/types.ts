export interface Commodity {
  id: string;
  name: string;
  price: number;
  previousPrice: number;
  high24h: number;
  low24h: number;
  buyVolume: number;
  sellVolume: number;
  totalVolume: number;
  trend: string;
  bullish: boolean;
  status: string;
  currentEvent: string | null;
  priceChange: number;
  priceChangePercent: number;
  lastUpdated: string;
}

export interface Candle {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface MarketNews {
  id: string;
  title: string;
  commodity: string;
  description: string;
  bullish: boolean;
  strength: number;
  remainingDuration: number;
  timestamp: string;
}

export interface MarketEvent {
  id: string;
  commodity: string;
  type: string;
  description: string;
  magnitude: number;
  active: boolean;
  startTime: string;
  endTime: string;
}

export interface ServerStatus {
  serverOnline: boolean;
  playersOnline: number;
  tps: number;
  marketTickCountdown: number;
  lastMarketUpdate: string;
  apiStatus: boolean;
}

export interface PriceUpdate {
  type: 'price_update' | 'market_news' | 'market_event' | 'status_update';
  commodity?: string;
  price?: number;
  change?: number;
  changePercent?: number;
  buyVolume?: number;
  sellVolume?: number;
  timestamp: number;
}

export type Timeframe = '1m' | '5m' | '15m' | '30m' | '1h' | '1d';

export type Trend = 'up' | 'down' | 'stable';

export interface CommodityCardData extends Commodity {
  marketStatus: 'open' | 'closed' | 'halted';
}
