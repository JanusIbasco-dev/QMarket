'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Commodity } from '@/lib/types';
import {
  formatPrice,
  formatVolume,
  formatPercent,
  getTrendColor,
  getChangeColor,
  COMMODITY_COLORS,
} from '@/lib/utils';
import { ArrowTrendingUpIcon, ArrowTrendingDownIcon } from '@heroicons/react/24/outline';

interface CommodityCardProps {
  commodity: Commodity;
  index: number;
}

export default function CommodityCard({ commodity, index }: CommodityCardProps) {
  const router = useRouter();
  const trendColor = getTrendColor(commodity.trend);
  const changeColor = getChangeColor(commodity.priceChange);
  const isUp = commodity.priceChange >= 0;
  const commodityColor = COMMODITY_COLORS[commodity.id] || '#3B82F6';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -4 }}
      onClick={() => router.push(`/commodity/${commodity.id}`)}
      className="relative bg-[#1A1A2E] border border-[#2A2A3E] rounded-2xl p-5 cursor-pointer group overflow-hidden"
    >
      {/* Glow effect */}
      <div
        className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-500"
        style={{ backgroundColor: commodityColor }}
      />

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold"
            style={{ backgroundColor: `${commodityColor}20`, color: commodityColor }}
          >
            {commodity.name.charAt(0)}
          </div>
          <div>
            <h3 className="text-white font-semibold">{commodity.name}</h3>
            <span className="text-[#8B8BA7] text-xs capitalize">{commodity.id}</span>
          </div>
        </div>
        {/* Trend indicator */}
        <div
          className="flex items-center space-x-1 px-2 py-1 rounded-lg text-xs font-medium"
          style={{ backgroundColor: `${trendColor}15`, color: trendColor }}
        >
          {commodity.trend === 'up' ? (
            <ArrowTrendingUpIcon className="w-4 h-4" />
          ) : (
            <ArrowTrendingDownIcon className="w-4 h-4" />
          )}
          <span>{commodity.trend.toUpperCase()}</span>
        </div>
      </div>

      {/* Price */}
      <div className="mb-4">
        <div className="text-2xl font-bold text-white">${formatPrice(commodity.price)}</div>
        <div className="flex items-center space-x-2 mt-1">
          <span className="text-sm font-medium" style={{ color: changeColor }}>
            {isUp ? '+' : ''}{formatPercent(commodity.priceChangePercent)}
          </span>
          <span className="text-[#8B8BA7] text-xs">24h</span>
        </div>
      </div>

      {/* Details grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-[#0B0B0F]/50 rounded-lg p-2.5">
          <span className="text-[#8B8BA7] text-xs block mb-1">Buy Volume</span>
          <span className="text-white text-sm font-medium">{formatVolume(commodity.buyVolume)}</span>
        </div>
        <div className="bg-[#0B0B0F]/50 rounded-lg p-2.5">
          <span className="text-[#8B8BA7] text-xs block mb-1">Sell Volume</span>
          <span className="text-white text-sm font-medium">{formatVolume(commodity.sellVolume)}</span>
        </div>
      </div>

      {/* Status & Event */}
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#2A2A3E]">
        <div className="flex items-center space-x-2">
          <div
            className={`w-2 h-2 rounded-full ${
              commodity.status === 'open' ? 'bg-[#16C784]' :
              commodity.status === 'closed' ? 'bg-[#EA3943]' : 'bg-[#F5B301]'
            }`}
          />
          <span className="text-[#8B8BA7] text-xs capitalize">{commodity.status}</span>
        </div>
        {commodity.currentEvent && (
          <div className="bg-[#F5B301]/10 text-[#F5B301] text-xs px-2 py-1 rounded-md">
            {commodity.currentEvent}
          </div>
        )}
      </div>
    </motion.div>
  );
}
