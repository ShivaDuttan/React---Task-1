import { useMemo } from 'react';
import type { ApexOptions } from 'apexcharts';
import { ApexChart } from '../ApexChart';

function generateBubbleData(baseval: number, count: number, yrange: { min: number; max: number }) {
  const series: [number, number, number][] = [];
  let time = baseval;
  for (let i = 0; i < count; i++) {
    // Deterministic pseudo-random based on index & baseval so chart stays stable
    const seed = Math.sin(i * 12.9898 + baseval * 0.0001) * 43758.5453;
    const rand1 = seed - Math.floor(seed);
    const seed2 = Math.sin(i * 78.233 + baseval * 0.0002) * 24634.6345;
    const rand2 = seed2 - Math.floor(seed2);
    const y = Math.floor(rand1 * (yrange.max - yrange.min + 1)) + yrange.min;
    const z = Math.floor(rand2 * 61) + 15;
    series.push([time, y, z]);
    time += 86400000;
  }
  return series;
}

export function PageStatisticsChart() {
  const series = useMemo(
    () => [
      { name: 'Session Duration', data: [45, 52, 38, 24, 33, 26, 21, 20, 6, 8, 15, 10] },
      { name: 'Page Views', data: [35, 41, 62, 42, 13, 18, 29, 37, 36, 51, 32, 35] },
      { name: 'Total Visits', data: [87, 57, 74, 99, 75, 38, 62, 47, 82, 56, 45, 47] },
    ],
    []
  );

  const options = useMemo<ApexOptions>(
    () => ({
      colors: ['#2274a5', '#32936f', '#ffbf00', '#e83f6f'],
      chart: { height: 350, type: 'line', toolbar: { show: true } },
      dataLabels: { enabled: false },
      stroke: { width: 4, curve: 'straight', dashArray: [0, 8, 5] },
      title: { text: 'Page Statistics', align: 'left', style: { fontSize: '14px', fontWeight: 600 } },
      legend: { position: 'bottom' },
      markers: { size: 0, hover: { sizeOffset: 6 } },
      xaxis: {
        labels: { trim: false },
        categories: [
          '01 Jan', '02 Jan', '03 Jan', '04 Jan', '05 Jan', '06 Jan',
          '07 Jan', '08 Jan', '09 Jan', '10 Jan', '11 Jan', '12 Jan',
        ],
      },
      tooltip: {
        y: [
          { title: { formatter: (val) => `${val} (mins)` } },
          { title: { formatter: (val) => `${val} per session` } },
          { title: { formatter: (val) => `${val}` } },
        ],
      },
      grid: { borderColor: '#f1f1f1' },
    }),
    []
  );

  return (
    <div className="silk-card overflow-hidden h-full flex flex-col">
      <div className="px-5 pt-5 pb-1">
        <h4 className="text-[1.15rem] font-semibold text-[#222d33] dark:text-white">
          Page Statistics
        </h4>
      </div>
      <div className="px-3 pb-3 flex-1">
        <ApexChart options={options} series={series} type="line" height={340} />
      </div>
    </div>
  );
}

export function RangeAreaComboChart() {
  const series = useMemo(
    () => [
      {
        type: 'rangeArea',
        name: 'Team B Range',
        data: [
          { x: 'Jan', y: [1100, 1900] },
          { x: 'Feb', y: [1200, 1800] },
          { x: 'Mar', y: [900, 2900] },
          { x: 'Apr', y: [1400, 2700] },
          { x: 'May', y: [2600, 3900] },
          { x: 'Jun', y: [500, 1700] },
          { x: 'Jul', y: [1900, 2300] },
          { x: 'Aug', y: [1000, 1500] },
        ],
      },
      {
        type: 'rangeArea',
        name: 'Team A Range',
        data: [
          { x: 'Jan', y: [3100, 3400] },
          { x: 'Feb', y: [4200, 5200] },
          { x: 'Mar', y: [3900, 4900] },
          { x: 'Apr', y: [3400, 3900] },
          { x: 'May', y: [5100, 5900] },
          { x: 'Jun', y: [5400, 6700] },
          { x: 'Jul', y: [4300, 4600] },
          { x: 'Aug', y: [2100, 2900] },
        ],
      },
      {
        type: 'line',
        name: 'Team B Median',
        data: [
          { x: 'Jan', y: 1500 },
          { x: 'Feb', y: 1700 },
          { x: 'Mar', y: 1900 },
          { x: 'Apr', y: 2200 },
          { x: 'May', y: 3000 },
          { x: 'Jun', y: 1000 },
          { x: 'Jul', y: 2100 },
          { x: 'Aug', y: 1200 },
          { x: 'Sep', y: 1800 },
          { x: 'Oct', y: 2000 },
        ],
      },
      {
        type: 'line',
        name: 'Team A Median',
        data: [
          { x: 'Jan', y: 3300 },
          { x: 'Feb', y: 4900 },
          { x: 'Mar', y: 4300 },
          { x: 'Apr', y: 3700 },
          { x: 'May', y: 5500 },
          { x: 'Jun', y: 5900 },
          { x: 'Jul', y: 4500 },
          { x: 'Aug', y: 2400 },
          { x: 'Sep', y: 2100 },
          { x: 'Oct', y: 1500 },
        ],
      },
    ],
    []
  );

  const options = useMemo<ApexOptions>(
    () => ({
      chart: { height: 350, type: 'rangeArea', animations: { speed: 500 } },
      colors: ['#2274a5', '#32936f', '#ffbf00', '#e83f6f'],
      dataLabels: { enabled: false },
      fill: { opacity: [0.24, 0.24, 1, 1] },
      forecastDataPoints: { count: 2, dashArray: 4 },
      stroke: { curve: 'straight', width: [0, 0, 2, 2] },
      legend: { show: true, customLegendItems: ['Team B', 'Team A'], inverseOrder: true, position: 'bottom' },
      title: { text: 'Range Area with Forecast Line (Combo)', align: 'left', style: { fontSize: '14px', fontWeight: 600 } },
      markers: { hover: { sizeOffset: 5 } },
    }),
    []
  );

  return (
    <div className="silk-card overflow-hidden h-full flex flex-col">
      <div className="px-5 pt-5 pb-1">
        <h4 className="text-[1.15rem] font-semibold text-[#222d33] dark:text-white">
          Range Area Chart
        </h4>
      </div>
      <div className="px-3 pb-3 flex-1">
        <ApexChart options={options} series={series} type="rangeArea" height={340} />
      </div>
    </div>
  );
}

export function DonutOverviewChart() {
  const series = useMemo(() => [44, 55, 41, 17, 15], []);
  const options = useMemo<ApexOptions>(
    () => ({
      chart: { type: 'donut' },
      dataLabels: { enabled: false },
      fill: { type: 'gradient' },
      labels: ['Direct', 'Organic', 'Social', 'Referral', 'Email'],
      legend: { position: 'right' },
      colors: ['#2274a5', '#32936f', '#ffbf00', '#e83f6f', '#0dcaf0'],
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: { width: '100%' },
            legend: { position: 'bottom' },
          },
        },
      ],
    }),
    []
  );

  return (
    <div className="silk-card overflow-hidden h-full flex flex-col">
      <div className="px-5 pt-5 pb-1">
        <h4 className="text-[1.15rem] font-semibold text-[#222d33] dark:text-white">
          Donut Chart
        </h4>
      </div>
      <div className="px-5 pb-4 pt-2 flex-1 flex items-center justify-center">
        <ApexChart options={options} series={series} type="donut" height={250} />
      </div>
    </div>
  );
}

export function BubbleOverviewChart() {
  const series = useMemo(
    () => [
      { name: 'Product1', data: generateBubbleData(new Date('11 Feb 2017 GMT').getTime(), 20, { min: 10, max: 60 }) },
      { name: 'Product2', data: generateBubbleData(new Date('11 Feb 2017 GMT').getTime() + 1000, 20, { min: 10, max: 60 }) },
      { name: 'Product3', data: generateBubbleData(new Date('11 Feb 2017 GMT').getTime() + 2000, 20, { min: 10, max: 60 }) },
      { name: 'Product4', data: generateBubbleData(new Date('11 Feb 2017 GMT').getTime() + 3000, 20, { min: 10, max: 60 }) },
    ],
    []
  );

  const options = useMemo<ApexOptions>(
    () => ({
      colors: ['#2274a5', '#32936f', '#ffbf00', '#e83f6f'],
      chart: { height: 350, type: 'bubble' },
      dataLabels: { enabled: false },
      fill: { type: 'gradient' },
      title: { text: '3D Bubble Chart', align: 'left', style: { fontSize: '14px', fontWeight: 600 } },
      xaxis: { tickAmount: 12, type: 'datetime', labels: { rotate: 0 } },
      yaxis: { max: 70 },
      responsive: [
        { breakpoint: 768, options: { chart: { height: 260 }, legend: { position: 'bottom' } } },
        { breakpoint: 480, options: { chart: { height: 220 }, xaxis: { labels: { rotate: -45 } } } },
      ],
    }),
    []
  );

  return (
    <div className="silk-card overflow-hidden">
      <div className="px-5 pt-5 pb-1">
        <h4 className="text-[1.15rem] font-semibold text-[#222d33] dark:text-white">
          Bubble Chart
        </h4>
      </div>
      <div className="px-3 pb-4">
        <ApexChart options={options} series={series} type="bubble" height={340} />
      </div>
    </div>
  );
}
