'use client';

import { useEffect, useState, useCallback } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Chart from '@/components/Chart';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorState from '@/components/ErrorState';
import PriceChange from '@/components/PriceChange';
import apiClient from '@/lib/api-client';
import { useWebSocket } from '@/hooks/useWebSocket';
import { Commodity, Candle, MarketNews } from '@/lib/types';
import {
  formatVolume,
  formatPercent,
  COLORS,
  COMMODITY_COLORS,
} from '@/lib/utils';
import {
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  NewspaperIcon,
} from '@heroicons/react/24/outline';

export default function CommodityPage() {
  const params = useParams();
  const id = params.id as string;
  const [commodity, setCommodity] = useState<Commodity | null>(null);
  const [history, setHistory] = useState<Candle[]>([]);
  const [news, setNews] = useState<MarketNews[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { subscribe } = useWebSocket();

  const fetchData = useCallback(async () => {
    try {
      setError(null);
      const [commodityData, historyData, newsData] = await Promise.all([
        apiClient.getCommodity(id),
        apiClient.getHistory(id),
        apiClient.getNews(),
      ]);
      setCommodity(commodityData);
      setHistory(historyData);
      setNews(newsData.filter((n) => n.commodity?.toLowerCase() === id));
    } catch {
      setError('Failed to load commodity data');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Subscribe to price updates
  useEffect(() => {
    const unsub = subscribe((update) => {
      const newPrice = update.price;
      if (update.commodity?.toLowerCase() === id && newPrice !== undefined) {
        setCommodity((prev) =>
          prev
            ? {
                ...prev,
                price: newPrice,
                priceChange: update.change ?? prev.priceChange,
                priceChangePercent: update.changePercent ?? prev.priceChangePercent,
                buyVolume: update.buyVolume ?? prev.buyVolume,
                sellVolume: update.sellVolume ?? prev.sellVolume,
              }
            : prev
        );
        // Add new candle data point
        if (newPrice) {
          setHistory((prev) => {
            if (prev.length === 0) return prev;
            const lastCandle = prev[prev.length - 1];
            const now = Date.now();
            // Update last candle with new price
            const updatedCandle = {
              ...lastCandle,
              close: newPrice,
              high: Math.max(lastCandle.high, newPrice),
              low: Math.min(lastCandle.low, newPrice),
              volume: lastCandle.volume + (update.buyVolume || 0) + (update.sellVolume || 0),
            };
            const newHistory = [...prev.slice(0, -1), updatedCandle];
            // Add new candle every minute
            if (now - lastCandle.time >= 60000) {
              newHistory.push({
                time: now,
                open: newPrice,
                high: newPrice,
                low: newPrice,
                close: newPrice,
                volume: 0,
              });
            }
            return newHistory;
          });
        }
      }
    });
    return () => unsub();
  }, [id, subscribe]);

  const commodityColor = COMMODITY_COLORS[id] || '#3B82F6';

  if (loading) return <LoadingSpinner text="Loading commodity..." />;
  if (error) return <ErrorState message={error} onRetry={fetchData} />;
  if (!commodity) return <ErrorState message="Commodity not found" />;

  const isUp = commodity.priceChange >= 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between mb-6"
      >
        <div className="flex items-center space-x-4">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-bold"
            style={{ backgroundColor: `${commodityColor}20`, color: commodityColor }}
          >
            {commodity.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center space-x-3">
              <h1 className="text-2xl sm:text-3xl font-bold text-white">{commodity.name}</h1>
              <span className="text-[#8B8BA7] text-sm capitalize">{commodity.id}</span>
            </div>
            <div className="flex items-center space-x-3 mt-1">
              <PriceChange
                price={commodity.price}
                change={commodity.priceChange}
                changePercent={commodity.priceChangePercent}
                size="md"
              />
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-3 mt-4 sm:mt-0">
          <span
            className={`px-3 py-1.5 rounded-lg text-sm font-medium flex items-center space-x-1.5 ${
              isUp ? 'bg-[#16C784]/10 text-[#16C784]' : 'bg-[#EA3943]/10 text-[#EA3943]'
            }`}
          >
            {isUp ? <ArrowTrendingUpIcon className="w-4 h-4" /> : <ArrowTrendingDownIcon className="w-4 h-4" />}
            <span>{isUp ? 'Bullish' : 'Bearish'}</span>
          </span>
          <span
            className={`px-3 py-1.5 rounded-lg text-sm font-medium ${
              commodity.status === 'open'
                ? 'bg-[#16C784]/10 text-[#16C784]'
                : commodity.status === 'closed'
                ? 'bg-[#EA3943]/10 text-[#EA3943]'
                : 'bg-[#F5B301]/10 text-[#F5B301]'
            }`}
          >
            {commodity.status}
          </span>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6"
      >
        <StatTile label="24h High" value={`$${commodity.high24h?.toFixed(2) || '0.00'}`} color={COLORS.green} />
        <StatTile label="24h Low" value={`$${commodity.low24h?.toFixed(2) || '0.00'}`} color={COLORS.red} />
        <StatTile label="Buy Volume" value={formatVolume(commodity.buyVolume)} color={COLORS.blue} />
        <StatTile label="Sell Volume" value={formatVolume(commodity.sellVolume)} color={COLORS.yellow} />
      </motion.div>

      {/* Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-6"
      >
        <Chart data={history} commodityId={id} />
      </motion.div>

      {/* News */}
      {news.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center space-x-2 mb-4">
            <NewspaperIcon className="w-5 h-5 text-[#8B8BA7]" />
            <h2 className="text-xl font-semibold text-white">Latest News</h2>
          </div>
          <div className="space-y-3">
            {news.slice(0, 5).map((item, index) => (
              <div
                key={item.id || index}
                className="bg-[#1A1A2E] border border-[#2A2A3E] rounded-xl p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-white font-medium text-sm">{item.title}</h3>
                  <span
                    className={`text-xs font-medium px-2 py-0.5 rounded ${
                      item.bullish ? 'bg-[#16C784]/10 text-[#16C784]' : 'bg-[#EA3943]/10 text-[#EA3943]'
                    }`}
                  >
                    {item.bullish ? 'Bullish' : 'Bearish'} {Math.round(item.strength * 100)}%
                  </span>
                </div>
                <p className="text-[#8B8BA7] text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Market Event */}
      {commodity.currentEvent && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 bg-[#F5B301]/10 border border-[#F5B301]/30 rounded-2xl p-4"
        >
          <div className="flex items-center space-x-2 mb-1">
            <span className="text-[#F5B301] font-semibold text-sm">Active Event</span>
          </div>
          <p className="text-white text-sm">{commodity.currentEvent}</p>
        </motion.div>
      )}
    </div>
  );
}

function StatTile({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="bg-[#1A1A2E] border border-[#2A2A3E] rounded-xl p-4">
      <span className="text-[#8B8BA7] text-xs block mb-1">{label}</span>
      <span className="text-white text-lg font-bold" style={{ color }}>
        {value}
      </span>
    </div>
  );
}
