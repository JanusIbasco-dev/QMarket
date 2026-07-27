import { Trend } from './types';

export const COLORS = {
  green: '#16C784',
  red: '#EA3943',
  yellow: '#F5B301',
  blue: '#3B82F6',
  darkBg: '#0B0B0F',
  cardBg: '#1A1A2E',
  cardBorder: '#2A2A3E',
  textPrimary: '#FFFFFF',
  textSecondary: '#8B8BA7',
} as const;

export function formatPrice(price: number): string {
  if (price >= 1000) {
    return price.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }
  return price.toLocaleString('en-US', {
    minimumFractionDigits: 4,
    maximumFractionDigits: 4,
  });
}

export function formatVolume(volume: number): string {
  if (volume >= 1_000_000) {
    return (volume / 1_000_000).toFixed(2) + 'M';
  }
  if (volume >= 1_000) {
    return (volume / 1_000).toFixed(1) + 'K';
  }
  return volume.toFixed(2);
}

export function formatPercent(value: number): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
}

export function formatDateTime(timestamp: string | number): string {
  const date = typeof timestamp === 'string' ? new Date(timestamp) : new Date(timestamp);
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatTimeAgo(timestamp: string): string {
  const now = Date.now();
  const then = new Date(timestamp).getTime();
  const diff = now - then;

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);

  if (hours > 0) return `${hours}h ago`;
  if (minutes > 0) return `${minutes}m ago`;
  return `${seconds}s ago`;
}

export function getTrendIcon(trend: Trend | string): string {
  switch (trend) {
    case 'up': return '▲';
    case 'down': return '▼';
    default: return '◆';
  }
}

export function getTrendColor(trend: Trend | string): string {
  switch (trend) {
    case 'up': return COLORS.green;
    case 'down': return COLORS.red;
    default: return COLORS.yellow;
  }
}

export function getChangeColor(change: number): string {
  return change >= 0 ? COLORS.green : COLORS.red;
}

export function classNames(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

export const COMMODITY_IDS = ['wheat', 'iron', 'gold', 'diamond', 'netherite'] as const;

export const COMMODITY_LABELS: Record<string, string> = {
  wheat: 'Wheat',
  iron: 'Iron',
  gold: 'Gold',
  diamond: 'Diamond',
  netherite: 'Netherite',
};

export const COMMODITY_COLORS: Record<string, string> = {
  wheat: '#E8D44D',
  iron: '#A8A8A8',
  gold: '#FFD700',
  diamond: '#00FFFF',
  netherite: '#4A0E4E',
};
