import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { SafeImage } from '../components/SafeImage';
import {
  BubbleOverviewChart,
  DonutOverviewChart,
  PageStatisticsChart,
  RangeAreaComboChart,
} from '../components/Dashboard/DashboardCharts';
import { FeatureSlider, type SlideItem } from '../components/Dashboard/FeatureSlider';
import { SupportTicketsTable, type TicketRow } from '../components/Dashboard/SupportTicketsTable';

interface StatCardItem {
  icon: string;
  title: string;
  amount: number;
  percentage: number;
  'percentage-icon': string;
}

interface TimelineData {
  title: string;
  activities: { initial: string; color: string; time: string; headline: string; details: string }[];
}

interface RecentCustomersData {
  title: string;
  customers: { name: string; email: string; avatar: string; time: string }[];
}

interface TrafficData {
  title: string;
  sources: { name: string; count: number; percentage: number; color: string }[];
}

interface SocialCardItem {
  platform: string;
  icon: string;
  bgColor: string;
  totalFollowers: string;
  lastMonth: string;
  totalMonth: string;
  growth: string;
  growthIcon: string;
}

const colorMap: Record<string, string> = {
  'bg-primary': 'bg-[#2274a5]',
  'bg-success': 'bg-[#32936f]',
  'bg-warning': 'bg-[#ffbf00]',
  'bg-danger': 'bg-[#e83f6f]',
  'bg-info': 'bg-[#0dcaf0]',
  primary: 'bg-[#2274a5]',
  success: 'bg-[#32936f]',
  warning: 'bg-[#ffbf00]',
  danger: 'bg-[#e83f6f]',
  info: 'bg-[#0dcaf0]',
  dark: 'bg-[#6d6b77]',
  secondary: 'bg-[#acaab2]',
};

const filterMultiplier: Record<string, number> = {
  '1': 1,
  '2': 6.4,
  '3': 42.5,
};

export function Dashboard() {
  const { t } = useTheme();
  const [period, setPeriod] = useState<'1' | '2' | '3'>('1');

  const [stats, setStats] = useState<StatCardItem[]>([]);
  const [slides, setSlides] = useState<SlideItem[]>([]);
  const [timeline, setTimeline] = useState<TimelineData>({ title: 'Activity Timeline', activities: [] });
  const [customers, setCustomers] = useState<RecentCustomersData>({ title: 'Recent Customers', customers: [] });
  const [traffic, setTraffic] = useState<TrafficData>({ title: 'Traffic Overview', sources: [] });
  const [social, setSocial] = useState<SocialCardItem[]>([]);
  const [ticketData, setTicketData] = useState<{ title: string; tickets: TicketRow[] }>({
    title: 'Support Tickets',
    tickets: [],
  });

  useEffect(() => {
    Promise.all([
      fetch('/data/dashboard/stat-card.json').then((r) => r.json()),
      fetch('/data/dashboard/feature-slider.json').then((r) => r.json()),
      fetch('/data/dashboard/timeline-card.json').then((r) => r.json()),
      fetch('/data/dashboard/recent-customers.json').then((r) => r.json()),
      fetch('/data/dashboard/traffic-card.json').then((r) => r.json()),
      fetch('/data/dashboard/social-card.json').then((r) => r.json()),
      fetch('/data/dashboard/ticket-data.json').then((r) => r.json()),
    ])
      .then(([s, sl, tl, cu, tr, so, tk]) => {
        setStats(s);
        setSlides(sl);
        setTimeline(tl);
        setCustomers(cu);
        setTraffic(tr);
        setSocial(so);
        setTicketData(tk);
      })
      .catch(() => {});
  }, []);

  const mult = filterMultiplier[period] || 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-7"
    >
      {/* Greeting Header & Filter */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-[1.6rem] font-semibold text-[#222d33] dark:text-white leading-tight mb-1">
            {t('Welcome back, John')}
          </h3>
          <p className="text-[15px] text-[#6d6b77] dark:text-[#c5c8d8] m-0">
            {period === '1'
              ? t('Here’s what’s happening in your store today.')
              : period === '2'
              ? 'Here’s a weekly summary of your store activity.'
              : 'Here’s your yearly store performance overview.'}
          </p>
        </div>

        <div className="w-full sm:w-56">
          <div className="relative bg-white dark:bg-[#2b3047] rounded-md border border-[#dee2e6] dark:border-[#3a405c] px-3 pt-4 pb-1.5 shadow-sm">
            <label
              htmlFor="dashboardPeriodSelect"
              className="absolute top-1 start-3 text-[11px] font-medium text-[#6d6b77] dark:text-[#a0a5ba]"
            >
              Filter
            </label>
            <select
              id="dashboardPeriodSelect"
              value={period}
              onChange={(e) => setPeriod(e.target.value as '1' | '2' | '3')}
              className="w-full bg-transparent text-sm font-medium text-[#222d33] dark:text-white focus:outline-none cursor-pointer"
            >
              <option value="1" className="dark:bg-[#2b3047]">Today</option>
              <option value="2" className="dark:bg-[#2b3047]">Weekly</option>
              <option value="3" className="dark:bg-[#2b3047]">Yearly</option>
            </select>
          </div>
        </div>
      </div>

      {/* Row 1: 4 Stat KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((item) => {
          const isDown = item['percentage-icon'].includes('down');
          const displayAmount = Math.round(item.amount * mult).toLocaleString('en-US');
          return (
            <div key={item.title} className="silk-card p-5 flex items-end justify-between gap-3">
              <div>
                <div className="mb-2">
                  <i className={`${item.icon} text-2xl text-[#2274a5]`} />
                </div>
                <span className="text-sm text-[#6d6b77] dark:text-[#c5c8d8] block">
                  {item.title}
                </span>
                <h4 className="text-[1.45rem] font-semibold text-[#222d33] dark:text-white mt-1 tabular-nums leading-none">
                  ${displayAmount}
                </h4>
              </div>
              <span
                className={`inline-flex items-center gap-0.5 text-xs font-medium px-2.5 py-1 rounded-full border bg-[#f6f9fc] dark:bg-[#21273e] border-[#e9ecef] dark:border-[#3a405c] tabular-nums ${
                  isDown ? 'text-[#e83f6f]' : 'text-[#32936f]'
                }`}
              >
                <i className={`${item['percentage-icon']} text-base leading-none`} />
                {item.percentage}%
              </span>
            </div>
          );
        })}
      </div>

      {/* Row 2: Page Statistics & Range Area Charts */}
      <div className="grid grid-cols-1 2xl:grid-cols-2 gap-6 items-stretch">
        <PageStatisticsChart />
        <RangeAreaComboChart />
      </div>

      {/* Row 3: Donut Chart & Feature Slider Carousel */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-stretch">
        <DonutOverviewChart />
        <FeatureSlider slides={slides} />
      </div>

      {/* Row 4: Activity Timeline, Recent Customers, Traffic Overview */}
      <div className="grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-6 items-stretch">
        {/* Activity Timeline */}
        <div className="silk-card overflow-hidden flex flex-col">
          <div className="px-5 pt-5 pb-2">
            <h4 className="text-[1.15rem] font-semibold text-[#222d33] dark:text-white">
              {timeline.title}
            </h4>
          </div>
          <div className="px-5 pt-2 pb-4 flex-1">
            {timeline.activities.map((act, idx) => (
              <div key={idx} className="sl-activity-item flex items-start gap-3 pb-4 last:pb-0">
                <div className="relative z-10 shrink-0">
                  <span
                    className={`w-[35px] h-[35px] rounded-full text-white text-sm font-semibold flex items-center justify-center ${
                      colorMap[act.color] || 'bg-[#2274a5]'
                    }`}
                  >
                    {act.initial}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-xs text-[#9b9aa3] block">{act.time}</span>
                  <h6 className="text-[13px] font-semibold text-[#222d33] dark:text-white mt-0.5 mb-0.5">
                    {act.headline}
                  </h6>
                  <p className="text-[13px] text-[#6d6b77] dark:text-[#c5c8d8] m-0">
                    {act.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Customers */}
        <div className="silk-card overflow-hidden flex flex-col">
          <div className="px-5 pt-5 pb-2">
            <h4 className="text-[1.15rem] font-semibold text-[#222d33] dark:text-white">
              {customers.title}
            </h4>
          </div>
          <div className="px-5 pt-2 pb-4 flex-1 space-y-4">
            {customers.customers.map((cust, idx) => (
              <div key={`${cust.email}-${idx}`} className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <SafeImage
                    src={cust.avatar}
                    alt={cust.name}
                    width={46}
                    height={46}
                    className="w-[46px] h-[46px] rounded-full border-[3px] border-[#2274a5] object-cover shrink-0"
                    fallbackText={cust.name[0]}
                  />
                  <div className="min-w-0">
                    <h6 className="text-sm font-semibold text-[#222d33] dark:text-white truncate">
                      {cust.name}
                    </h6>
                    <span className="text-xs text-[#6d6b77] dark:text-[#c5c8d8] truncate block">
                      {cust.email}
                    </span>
                  </div>
                </div>
                <span className="text-xs text-[#9b9aa3] whitespace-nowrap shrink-0">
                  {cust.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Traffic Overview */}
        <div className="silk-card overflow-hidden flex flex-col xl:col-span-2 2xl:col-span-1">
          <div className="px-5 pt-5 pb-2">
            <h4 className="text-[1.15rem] font-semibold text-[#222d33] dark:text-white">
              {traffic.title}
            </h4>
          </div>
          <div className="px-5 pt-2 pb-5 flex-1 space-y-4">
            {traffic.sources.map((src) => (
              <div key={src.name}>
                <div className="flex items-center justify-between text-sm font-semibold text-[#222d33] dark:text-white mb-1.5 tabular-nums">
                  <span>{src.name}</span>
                  <span>{src.count.toLocaleString('en-US')}</span>
                </div>
                <div className="w-full h-4 rounded-full bg-[#e9ecef] dark:bg-[#21273e] overflow-hidden">
                  <div
                    className={`h-full rounded-full flex items-center justify-center text-[10px] font-semibold text-white transition-all duration-500 ${
                      colorMap[src.color] || 'bg-[#2274a5]'
                    }`}
                    style={{ width: `${src.percentage}%` }}
                  >
                    {src.percentage}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 5: Social Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {social.map((card) => (
          <div key={card.platform} className="silk-card overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#dee2e6] dark:border-[#3a405c]">
              <div
                className={`w-[60px] h-[60px] rounded-2xl flex items-center justify-center text-white text-3xl ${
                  colorMap[card.bgColor] || 'bg-[#2274a5]'
                }`}
              >
                <i className={card.icon} />
              </div>
              <h4 className="text-[1.35rem] font-semibold text-[#222d33] dark:text-white tabular-nums">
                {card.totalFollowers}
              </h4>
            </div>
            <div className="px-5 py-2">
              <div className="flex items-center justify-between py-3.5 border-b border-[#dee2e6] dark:border-[#3a405c] text-sm">
                <span className="text-[#6d6b77] dark:text-[#c5c8d8]">Last Month</span>
                <span className="font-medium text-[#222d33] dark:text-white tabular-nums">
                  {card.lastMonth}
                </span>
              </div>
              <div className="flex items-center justify-between py-3.5 text-sm">
                <span className="text-[#6d6b77] dark:text-[#c5c8d8]">Total Month</span>
                <div className="flex items-center gap-2.5">
                  <span className="font-medium text-[#222d33] dark:text-white tabular-nums">
                    {card.totalMonth}
                  </span>
                  <span className="inline-flex items-center text-xs font-medium px-2 py-0.5 rounded-full bg-[#f6f9fc] dark:bg-[#21273e] border border-[#e9ecef] dark:border-[#3a405c] text-[#32936f] tabular-nums">
                    <i className={`${card.growthIcon} text-base leading-none`} />
                    {card.growth}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Row 6: Support Tickets Table */}
      <SupportTicketsTable title={ticketData.title} initialTickets={ticketData.tickets} />

      {/* Row 7: Bubble Chart */}
      <BubbleOverviewChart />
    </motion.div>
  );
}
