'use client';

import { motion } from 'framer-motion';
import { ServerStatus as ServerStatusType } from '@/lib/types';
import { formatDateTime } from '@/lib/utils';
import {
  ServerIcon,
  UserGroupIcon,
  ClockIcon,
  ArrowPathIcon,
} from '@heroicons/react/24/outline';

interface ServerStatusProps {
  status: ServerStatusType | null;
  loading: boolean;
  wsConnected: boolean;
}

function StatusTile({
  icon,
  label,
  value,
  color,
  active,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  color: string;
  active?: boolean;
}) {
  return (
    <div className="bg-[#1A1A2E] border border-[#2A2A3E] rounded-2xl p-5">
      <div className="flex items-center space-x-3 mb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: `${color}20` }}
        >
          {icon}
        </div>
        <span className="text-[#8B8BA7] text-sm font-medium">{label}</span>
      </div>
      <div className="flex items-center space-x-2">
        {active !== undefined && (
          <div
            className={`w-2.5 h-2.5 rounded-full ${
              active ? 'bg-[#16C784] shadow-[0_0_8px_#16C784]' : 'bg-[#EA3943]'
            }`}
          />
        )}
        <span className="text-white text-xl font-bold">{value}</span>
      </div>
    </div>
  );
}

export default function ServerStatusDisplay({ status, loading, wsConnected }: ServerStatusProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="bg-[#1A1A2E] border border-[#2A2A3E] rounded-2xl p-5 animate-pulse"
          >
            <div className="h-4 bg-[#2A2A3E] rounded w-20 mb-3" />
            <div className="h-8 bg-[#2A2A3E] rounded w-16" />
          </div>
        ))}
      </div>
    );
  }

  const tiles = [
    {
      icon: <ServerIcon className="w-5 h-5 text-[#16C784]" />,
      label: 'Server',
      value: status?.serverOnline ? 'Online' : 'Offline',
      color: '#16C784',
      active: status?.serverOnline,
    },
    {
      icon: <UserGroupIcon className="w-5 h-5 text-[#3B82F6]" />,
      label: 'Players Online',
      value: status?.playersOnline ?? 0,
      color: '#3B82F6',
    },
    {
      icon: <ArrowPathIcon className="w-5 h-5 text-[#F5B301]" />,
      label: 'TPS',
      value: status?.tps?.toFixed(1) ?? '0.0',
      color: '#F5B301',
    },
    {
      icon: <ClockIcon className="w-5 h-5 text-[#8B8BA7]" />,
      label: 'Market Tick',
      value: `${status?.marketTickCountdown ?? 0}s`,
      color: '#8B8BA7',
    },
  ];

  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {tiles.map((tile, index) => (
          <motion.div
            key={tile.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <StatusTile {...tile} />
          </motion.div>
        ))}
      </div>

      {/* Additional info */}
      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
        <div className="flex items-center space-x-2">
          <div
            className={`w-2 h-2 rounded-full ${
              wsConnected
                ? 'bg-[#16C784] shadow-[0_0_6px_#16C784]'
                : 'bg-[#EA3943]'
            }`}
          />
          <span className="text-[#8B8BA7]">
            WebSocket: {wsConnected ? 'Connected' : 'Disconnected'}
          </span>
        </div>
        {status?.lastMarketUpdate && (
          <div className="flex items-center space-x-2">
            <span className="text-[#8B8BA7]">
              Last Update: {formatDateTime(status.lastMarketUpdate)}
            </span>
          </div>
        )}
        {status && (
          <div className="flex items-center space-x-2">
            <div
              className={`w-2 h-2 rounded-full ${
                status.apiStatus ? 'bg-[#16C784]' : 'bg-[#EA3943]'
              }`}
            />
            <span className="text-[#8B8BA7]">
              API: {status.apiStatus ? 'Connected' : 'Disconnected'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
