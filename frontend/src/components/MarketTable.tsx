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
  getTrendIcon,
  COMMODITY_COLORS,
} from '@/lib/utils';

interface MarketTableProps {
  commodities: Commodity[];
}

export default function MarketTable({ commodities }: MarketTableProps) {
  const router = useRouter();

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-[#2A2A3E]">
            <th className="text-left text-[#8B8BA7] text-xs font-medium uppercase tracking-wider px-4 py-3">
              Commodity
            </th>
            <th className="text-right text-[#8B8BA7] text-xs font-medium uppercase tracking-wider px-4 py-3">
              Price
            </th>
            <th className="text-right text-[#8B8BA7] text-xs font-medium uppercase tracking-wider px-4 py-3">
              24h Change
            </th>
            <th className="text-right text-[#8B8BA7] text-xs font-medium uppercase tracking-wider px-4 py-3 hidden sm:table-cell">
              Trend
            </th>
            <th className="text-right text-[#8B8BA7] text-xs font-medium uppercase tracking-wider px-4 py-3 hidden md:table-cell">
              Buy Vol
            </th>
            <th className="text-right text-[#8B8BA7] text-xs font-medium uppercase tracking-wider px-4 py-3 hidden md:table-cell">
              Sell Vol
            </th>
            <th className="text-right text-[#8B8BA7] text-xs font-medium uppercase tracking-wider px-4 py-3">
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          {commodities.map((commodity, index) => {
            const trendColor = getTrendColor(commodity.trend);
            const changeColor = getChangeColor(commodity.priceChange);
            const commodityColor = COMMODITY_COLORS[commodity.id] || '#3B82F6';

            return (
              <motion.tr
                key={commodity.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => router.push(`/commodity/${commodity.id}`)}
                className="border-b border-[#2A2A3E]/50 hover:bg-[#1A1A2E] cursor-pointer transition-colors group"
              >
                <td className="px-4 py-4">
                  <div className="flex items-center space-x-3">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
                      style={{ backgroundColor: `${commodityColor}20`, color: commodityColor }}
                    >
                      {commodity.name.charAt(0)}
                    </div>
                    <div>
                      <span className="text-white text-sm font-medium group-hover:text-[#3B82F6] transition-colors">
                        {commodity.name}
                      </span>
                      <span className="text-[#8B8BA7] text-xs ml-2 capitalize">
                        {commodity.id}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 text-right text-white text-sm font-medium">
                  ${formatPrice(commodity.price)}
                </td>
                <td className="px-4 py-4 text-right">
                  <span className="text-sm font-medium" style={{ color: changeColor }}>
                    {formatPercent(commodity.priceChangePercent)}
                  </span>
                </td>
                <td className="px-4 py-4 text-right hidden sm:table-cell">
                  <span className="text-sm font-medium" style={{ color: trendColor }}>
                    {getTrendIcon(commodity.trend)}
                  </span>
                </td>
                <td className="px-4 py-4 text-right text-[#8B8BA7] text-sm hidden md:table-cell">
                  {formatVolume(commodity.buyVolume)}
                </td>
                <td className="px-4 py-4 text-right text-[#8B8BA7] text-sm hidden md:table-cell">
                  {formatVolume(commodity.sellVolume)}
                </td>
                <td className="px-4 py-4 text-right">
                  <span
                    className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${
                      commodity.status === 'open'
                        ? 'bg-[#16C784]/10 text-[#16C784]'
                        : commodity.status === 'closed'
                        ? 'bg-[#EA3943]/10 text-[#EA3943]'
                        : 'bg-[#F5B301]/10 text-[#F5B301]'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                        commodity.status === 'open'
                          ? 'bg-[#16C784]'
                          : commodity.status === 'closed'
                          ? 'bg-[#EA3943]'
                          : 'bg-[#F5B301]'
                      }`}
                    />
                    {commodity.status}
                  </span>
                </td>
              </motion.tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
