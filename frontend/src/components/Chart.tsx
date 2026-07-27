'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import {
  createChart,
  CandlestickSeries,
  LineSeries,
  IChartApi,
  ISeriesApi,
  CandlestickData,
  LineData,
  Time,
} from 'lightweight-charts';
import { Candle, Timeframe } from '@/lib/types';
import { COLORS } from '@/lib/utils';

interface ChartProps {
  data: Candle[];
  commodityId: string;
}

const TIMEFRAMES: { label: string; value: Timeframe }[] = [
  { label: '1m', value: '1m' },
  { label: '5m', value: '5m' },
  { label: '15m', value: '15m' },
  { label: '30m', value: '30m' },
  { label: '1H', value: '1h' },
  { label: '1D', value: '1d' },
];

export default function Chart({ data }: ChartProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candlestickSeriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null);
  const lineSeriesRef = useRef<ISeriesApi<'Line'> | null>(null);
  const [timeframe, setTimeframe] = useState<Timeframe>('1h');
  const [chartType, setChartType] = useState<'candlestick' | 'line'>('candlestick');

  const initChart = useCallback(() => {
    if (!chartContainerRef.current) return null;

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { color: '#1A1A2E' },
        textColor: '#8B8BA7',
      },
      grid: {
        vertLines: { color: '#2A2A3E' },
        horzLines: { color: '#2A2A3E' },
      },
      crosshair: {
        mode: 0,
        vertLine: {
          color: '#3B82F6',
          width: 1,
          style: 2,
          labelBackgroundColor: '#3B82F6',
        },
        horzLine: {
          color: '#3B82F6',
          width: 1,
          style: 2,
          labelBackgroundColor: '#3B82F6',
        },
      },
      timeScale: {
        borderColor: '#2A2A3E',
        timeVisible: true,
        secondsVisible: false,
      },
      rightPriceScale: {
        borderColor: '#2A2A3E',
      },
      width: chartContainerRef.current.clientWidth,
      height: 500,
    });

    // v5 API: use addSeries with series definition
    const candlestickSeries = chart.addSeries(CandlestickSeries, {
      upColor: COLORS.green,
      downColor: COLORS.red,
      borderDownColor: COLORS.red,
      borderUpColor: COLORS.green,
      wickDownColor: COLORS.red,
      wickUpColor: COLORS.green,
    });

    const lineSeries = chart.addSeries(LineSeries, {
      color: COLORS.blue,
      lineWidth: 2,
      crosshairMarkerVisible: true,
      crosshairMarkerRadius: 6,
    });

    // Initially show candlestick, hide line
    lineSeries.applyOptions({ visible: false });

    chartRef.current = chart;
    candlestickSeriesRef.current = candlestickSeries;
    lineSeriesRef.current = lineSeries;

    const handleResize = () => {
      if (chartContainerRef.current) {
        chart.applyOptions({
          width: chartContainerRef.current.clientWidth,
        });
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
      chartRef.current = null;
      candlestickSeriesRef.current = null;
      lineSeriesRef.current = null;
    };
  }, []);

  useEffect(() => {
    const cleanup = initChart();
    return () => {
      if (cleanup) cleanup();
    };
  }, [initChart]);

  // Update data based on chart type
  useEffect(() => {
    if (!candlestickSeriesRef.current || !lineSeriesRef.current || !data.length) return;

    const candleData: CandlestickData[] = data.map((d) => ({
      time: (d.time / 1000) as Time,
      open: d.open,
      high: d.high,
      low: d.low,
      close: d.close,
    }));

    const lineData: LineData[] = data.map((d) => ({
      time: (d.time / 1000) as Time,
      value: d.close,
    }));

    candlestickSeriesRef.current.setData(candleData);
    lineSeriesRef.current.setData(lineData);
  }, [data]);

  // Toggle series visibility when chart type changes
  useEffect(() => {
    if (!candlestickSeriesRef.current || !lineSeriesRef.current) return;

    if (chartType === 'candlestick') {
      candlestickSeriesRef.current.applyOptions({ visible: true } as any);
      lineSeriesRef.current.applyOptions({ visible: false } as any);
    } else {
      candlestickSeriesRef.current.applyOptions({ visible: false } as any);
      lineSeriesRef.current.applyOptions({ visible: true } as any);
    }
  }, [chartType]);

  return (
    <div className="bg-[#1A1A2E] border border-[#2A2A3E] rounded-2xl p-4">
      {/* Controls */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setChartType('candlestick')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              chartType === 'candlestick'
                ? 'bg-[#3B82F6]/20 text-[#3B82F6]'
                : 'text-[#8B8BA7] hover:text-white hover:bg-[#2A2A3E]'
            }`}
          >
            Candlestick
          </button>
          <button
            onClick={() => setChartType('line')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              chartType === 'line'
                ? 'bg-[#3B82F6]/20 text-[#3B82F6]'
                : 'text-[#8B8BA7] hover:text-white hover:bg-[#2A2A3E]'
            }`}
          >
            Line
          </button>
        </div>

        <div className="flex items-center space-x-1">
          {TIMEFRAMES.map((tf) => (
            <button
              key={tf.value}
              onClick={() => setTimeframe(tf.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                timeframe === tf.value
                  ? 'bg-[#3B82F6]/20 text-[#3B82F6]'
                  : 'text-[#8B8BA7] hover:text-white hover:bg-[#2A2A3E]'
              }`}
            >
              {tf.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div ref={chartContainerRef} className="w-full" />
    </div>
  );
}
