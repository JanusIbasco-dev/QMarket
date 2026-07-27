'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import CommodityCard from '@/components/CommodityCard';
import Heatmap from '@/components/Heatmap';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorState from '@/components/ErrorState';
import apiClient from '@/lib/api-client';
import { useWebSocket } from '@/hooks/useWebSocket';
import { Commodity } from '@/lib/types';
import { COLORS } from '@/lib/utils';

export default function HomePage() {
  const [commodities, setCommodities] = useState<Commodity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { connected } = useWebSocket();

  const fetchData = useCallback(async () => {
    try {
      setError(null);
      const data = await apiClient.getCommodities();
      setCommodities(data);
    } catch (err) {
      setError('Failed to load market data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const totalVolume = commodities.reduce((sum, c) => sum + (c.totalVolume || c.buyVolume + c.sellVolume), 0);
  const avgChange = commodities.length > 0
    ? commodities.reduce((sum, c) => sum + c.priceChangePercent, 0) / commodities.length
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white">
              Market Overview
            </h1>
            <p className="text-[#8B8BA7] mt-1">
              Live commodity prices from the QExchange economy
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <div
              className={`w-2 h-2 rounded-full ${
                connected ? 'bg-[#16C784] animate-live' : 'bg-[#EA3943]'
              }`}
            />
            <span className="text-[#8B8BA7] text-sm">
              {connected ? 'Live' : 'Disconnected'}
            </span>
          </div>
        </div>

        {/* Market summary */}
        {!loading && !error && commodities.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
            <SummaryTile label="Total Volume" value={`$${(totalVolume / 1000).toFixed(1)}K`} color={COLORS.blue} />
            <SummaryTile
              label="Avg Change"
              value={`${avgChange >= 0 ? '+' : ''}${avgChange.toFixed(2)}%`}
              color={avgChange >= 0 ? COLORS.green : COLORS.red}
            />
            <SummaryTile label="Commodities" value={commodities.length.toString()} color={COLORS.yellow} />
            <SummaryTile label="Market" value={connected ? 'Active' : 'Offline'} color={connected ? COLORS.green : COLORS.red} />
          </div>
        )}
      </motion.div>

      {/* Loading */}
      {loading && <LoadingSpinner text="Loading market data..." />}

      {/* Error */}
      {error && <ErrorState message={error} onRetry={fetchData} />}

      {/* Commodity Cards */}
      {!loading && !error && commodities.length > 0 && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <h2 className="text-xl font-semibold text-white mb-4">Commodities</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              {commodities.map((commodity, index) => (
                <CommodityCard key={commodity.id} commodity={commodity} index={index} />
              ))}
            </div>
          </motion.div>

          {/* Heatmap */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-8"
          >
            <h2 className="text-xl font-semibold text-white mb-4">Market Heatmap</h2>
            <Heatmap commodities={commodities} />
          </motion.div>
        </>
      )}
    </div>
  );
}

function SummaryTile({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="bg-[#1A1A2E] border border-[#2A2A3E] rounded-xl p-4">
      <span className="text-[#8B8BA7] text-xs block mb-1">{label}</span>
      <span className="text-white text-lg font-bold" style={{ color }}>
        {value}
      </span>
    </div>
  );
}
