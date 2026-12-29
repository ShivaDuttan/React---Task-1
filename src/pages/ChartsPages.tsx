import { useMemo } from 'react';
import { motion } from 'framer-motion';
import type { ApexOptions } from 'apexcharts';
import { ApexChart } from '../components/ApexChart';

const palette = ['#2274a5', '#32936f', '#ffbf00', '#e83f6f', '#0dcaf0'];

export function LineChartPage() {
  const series = useMemo(
    () => [
      { name: 'Desktop', data: [10, 41, 35, 51, 49, 62, 69, 91, 148] },
      { name: 'Mobile', data: [18, 28, 30, 44, 52, 58, 72, 85, 112] },
    ],
    []
  );
  const options = useMemo<ApexOptions>(
    () => ({
      colors: palette,
      stroke: { curve: 'smooth', width: 3 },
      xaxis: { categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'] },
      title: { text: 'Product Trends by Month', align: 'left' },
    }),
    []
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h3 className="text-[1.5rem] font-semibold text-[#222d33] dark:text-white">Line Chart</h3>
      <div className="silk-card p-5">
        <ApexChart options={options} series={series} type="line" height={380} />
      </div>
    </motion.div>
  );
}

export function AreaChartPage() {
  const series = useMemo(
    () => [
      { name: 'Series 1', data: [31, 40, 28, 51, 42, 109, 100] },
      { name: 'Series 2', data: [11, 32, 45, 32, 34, 52, 41] },
    ],
    []
  );
  const options = useMemo<ApexOptions>(
    () => ({
      colors: palette,
      dataLabels: { enabled: false },
      stroke: { curve: 'smooth' },
      xaxis: { categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
      title: { text: 'Weekly Engagement Area Chart', align: 'left' },
    }),
    []
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h3 className="text-[1.5rem] font-semibold text-[#222d33] dark:text-white">Area Chart</h3>
      <div className="silk-card p-5">
        <ApexChart options={options} series={series} type="area" height={380} />
      </div>
    </motion.div>
  );
}

export function ColumnChartPage() {
  const series = useMemo(
    () => [
      { name: 'Net Profit', data: [44, 55, 57, 56, 61, 58, 63, 60, 66] },
      { name: 'Revenue', data: [76, 85, 101, 98, 87, 105, 91, 114, 94] },
      { name: 'Free Cash Flow', data: [35, 41, 36, 26, 45, 48, 52, 53, 41] },
    ],
    []
  );
  const options = useMemo<ApexOptions>(
    () => ({
      colors: palette,
      plotOptions: { bar: { horizontal: false, columnWidth: '55%' } },
      dataLabels: { enabled: false },
      stroke: { show: true, width: 2, colors: ['transparent'] },
      xaxis: { categories: ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'] },
      title: { text: 'Revenue & Profit Comparison', align: 'left' },
    }),
    []
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h3 className="text-[1.5rem] font-semibold text-[#222d33] dark:text-white">Column Chart</h3>
      <div className="silk-card p-5">
        <ApexChart options={options} series={series} type="bar" height={380} />
      </div>
    </motion.div>
  );
}

export function FunnelChartPage() {
  const series = useMemo(
    () => [
      {
        name: 'Funnel Series',
        data: [1380, 1100, 990, 880, 740, 548, 330, 200],
      },
    ],
    []
  );
  const options = useMemo<ApexOptions>(
    () => ({
      colors: ['#2274a5'],
      plotOptions: {
        bar: { borderRadius: 0, horizontal: true, barHeight: '80%', isFunnel: true },
      },
      dataLabels: {
        enabled: true,
        formatter: (_val, opt) =>
          `${opt?.w?.globals?.labels?.[opt.dataPointIndex] ?? ''}: ${opt?.w?.globals?.series?.[0]?.[opt.dataPointIndex] ?? ''}`,
      },
      xaxis: {
        categories: ['Sourced', 'Screened', 'Assessed', 'HR Interview', 'Technical', 'Verify', 'Offered', 'Hired'],
      },
      title: { text: 'Recruitment Funnel', align: 'center' },
    }),
    []
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h3 className="text-[1.5rem] font-semibold text-[#222d33] dark:text-white">Funnel Chart</h3>
      <div className="silk-card p-5">
        <ApexChart options={options} series={series} type="bar" height={400} />
      </div>
    </motion.div>
  );
}

export function PieChartPage() {
  const series = useMemo(() => [44, 55, 13, 43, 22], []);
  const options = useMemo<ApexOptions>(
    () => ({
      colors: palette,
      labels: ['Team A', 'Team B', 'Team C', 'Team D', 'Team E'],
      legend: { position: 'bottom' },
    }),
    []
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h3 className="text-[1.5rem] font-semibold text-[#222d33] dark:text-white">Pie Chart</h3>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="silk-card p-5">
          <h5 className="text-base font-semibold text-[#222d33] dark:text-white mb-4">Simple Pie</h5>
          <ApexChart options={options} series={series} type="pie" height={340} />
        </div>
        <div className="silk-card p-5">
          <h5 className="text-base font-semibold text-[#222d33] dark:text-white mb-4">Gradient Donut</h5>
          <ApexChart options={{ ...options, fill: { type: 'gradient' } }} series={series} type="donut" height={340} />
        </div>
      </div>
    </motion.div>
  );
}
