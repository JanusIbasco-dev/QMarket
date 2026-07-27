'use client';

import { motion } from 'framer-motion';
import { Commodity } from '@/lib/types';
import { formatPrice, formatVolume, formatPercent, COMMODITY_COLORS } from '@/lib/utils';
import {
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  ChartBarIcon,
} from '@heroicons/react/24/outline';

interface TopMoversProps {
  commodities: Commodity[];
}

function MoversSection({
  title,
  items,
  icon,
  color,
  sortKey,
  ascending,
}: {
  title: string;
  items: Commodity[];
  icon: React.ReactNode;
  color: string;
  sortKey: 'priceChangePercent' | 'buyVolume' | 'sellVolume' | 'totalVolume';
  ascending?: boolean;
}) {
  const sorted = [...items].sort((a, b) => {
    const aVal = a[sortKey] || 0;
    const bVal = b[sortKey] || 0;
    return ascending ? aVal - bVal : bVal - aVal;
  });

  const topItems = sorted.slice(0, 5);

  return (
    <div className="bg-[#1A1A2E] border border-[#2A2A3E] rounded-2xl p-5">
      <div className="flex items-center space-x-2 mb-4">
        {icon}
        <h3 className="text-white font-semibold text-sm">{title}</h3>
      </div>

      <div className="space-y-2">
        {topItems.length === 0 ? (
          <p className="text-[#8B8BA7] text-sm">No data available</p>
        ) : (
          topItems.map((item, index) => {
            const commodityColor = COMMODITY_COLORS[item.id] || '#3B82F6';
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-[#2A2A3E] transition-colors"
              >
                <div className="flex items-center space-x-2">
                  <span className="text-[#8B8BA7] text-xs w-5">{index + 1}.</span>
                  <div
                    className="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold"
                    style={{ backgroundColor: `${commodityColor}20`, color: commodityColor }}
                  >
                    {item.name.charAt(0)}
                  </div>
                  <span className="text-white text-sm font-medium">{item.name}</span>
                </div>
                <span className="text-sm font-medium" style={{ color }}>
                  {sortKey === 'priceChangePercent'
                    ? formatPercent(item.priceChangePercent)
                    : formatVolume(item[sortKey] || 0)}
                </span>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default function TopMovers({ commodities }: TopMoversProps) {
  // Sort gainers (highest positive change) and losers (most negative change)
  const gainers = [...commodities]
    .filter((c) => c.priceChangePercent > 0)
    .sort((a, b) => b.priceChangePercent - a.priceChangePercent);

  const losers = [...commodities]
    .filter((c) => c.priceChangePercent < 0)
    .sort((a, b) => a.priceChangePercent - b.priceChangePercent);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <MoversSection
          title="Top Gainers"
          items={gainers}
          icon={<ArrowTrendingUpIcon className="w-5 h-5 text-[#16C784]" />}
          color="#16C784"
          sortKey="priceChangePercent"
        />
        <MoversSection
          title="Top Losers"
          items={losers}
          icon={<ArrowTrendingDownIcon className="w-5 h-5 text-[#EA3943]" />}
          color="#EA3943"
          sortKey="priceChangePercent"
          ascending={true}
        />
        <MoversSection
          title="Highest Volume"
          items={commodities}
          icon={<ChartBarIcon className="w-5 h-5 text-[#3B82F6]" />}
          color="#3B82F6"
          sortKey="totalVolume"
        />
        <MoversSection
          title="Most Bought"
          items={commodities}
          icon={<ArrowUpIcon className="w-5 h-5 text-[#16C784]" />}
          color="#16C784"
          sortKey="buyVolume"
        />
        <MoversSection
          title="Most Sold"
          items={commodities}
          icon={<ArrowDownIcon className="w-5 h-5 text-[#EA3943]" />}
          color="#EA3943"
          sortKey="sellVolume"
        />
      </div>
    </div>
  );
}
