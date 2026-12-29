import { useEffect, useRef } from 'react';
import ApexCharts, { type ApexOptions } from 'apexcharts';
import { useTheme } from '../context/ThemeContext';

interface ApexChartProps {
  options: ApexOptions;
  series: ApexOptions['series'];
  type: NonNullable<ApexOptions['chart']>['type'];
  height?: number | string;
}

export function ApexChart({ options, series, type, height = 350 }: ApexChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<ApexCharts | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    if (!containerRef.current) return;

    const mergedOptions: ApexOptions = {
      ...options,
      series,
      chart: {
        ...options.chart,
        type,
        height,
        background: 'transparent',
        fontFamily: 'Inter, Mona Sans, system-ui, sans-serif',
        toolbar: options.chart?.toolbar ?? { show: true },
      },
      theme: {
        ...options.theme,
        mode: theme === 'dark' ? 'dark' : 'light',
      },
      grid: {
        ...options.grid,
        borderColor: theme === 'dark' ? '#3a405c' : options.grid?.borderColor ?? '#f1f1f1',
      },
    };

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const chart = new ApexCharts(containerRef.current, mergedOptions);
    chartRef.current = chart;
    chart.render();

    return () => {
      chart.destroy();
      chartRef.current = null;
    };
  }, [options, series, type, height, theme]);

  return <div ref={containerRef} className="w-full" />;
}
