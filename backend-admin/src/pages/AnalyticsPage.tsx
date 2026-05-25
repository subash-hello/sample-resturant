import React, { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, BarChart2, PieChart, DollarSign } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const API = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

/* ── Dataset per period ─────────────────────────────────────── */
const DATA = {
  week: {
    bars: [
      { label: 'Mon', revenue: 6200,  guests: 84  },
      { label: 'Tue', revenue: 5800,  guests: 76  },
      { label: 'Wed', revenue: 7100,  guests: 98  },
      { label: 'Thu', revenue: 8400,  guests: 112 },
      { label: 'Fri', revenue: 12800, guests: 168 },
      { label: 'Sat', revenue: 15200, guests: 204 },
      { label: 'Sun', revenue: 9600,  guests: 128 },
    ],
    kpis: {
      revenue:  { value: '$65,100',  change: '+11.2%', up: true  },
      avgOrder: { value: '$62.80',   change: '+3.1%',  up: true  },
      turnover: { value: '2.6x /day',change: '+0.2x',  up: true  },
      cancel:   { value: '3.8%',     change: '-0.9%',  up: false },
    },
    trafficLabel: 'Daily revenue this week',
    chartTitle:   'This Week — Daily Revenue',
    yLabels: ['$0', '$4k', '$8k', '$12k', '$16k'],
  },
  month: {
    bars: [
      { label: 'W1',  revenue: 38400, guests: 520 },
      { label: 'W2',  revenue: 42100, guests: 578 },
      { label: 'W3',  revenue: 35600, guests: 480 },
      { label: 'W4',  revenue: 49800, guests: 670 },
    ],
    kpis: {
      revenue:  { value: '$165,900', change: '+18.4%', up: true  },
      avgOrder: { value: '$68.40',   change: '+5.2%',  up: true  },
      turnover: { value: '2.8x /day',change: '+0.3x',  up: true  },
      cancel:   { value: '4.2%',     change: '-1.8%',  up: false },
    },
    trafficLabel: 'Weekly revenue this month',
    chartTitle:   'This Month — Weekly Revenue',
    yLabels: ['$0', '$15k', '$30k', '$45k', '$60k'],
  },
  year: {
    bars: [
      { label: 'Jan', revenue: 28400, guests: 820  },
      { label: 'Feb', revenue: 31200, guests: 940  },
      { label: 'Mar', revenue: 29800, guests: 870  },
      { label: 'Apr', revenue: 35600, guests: 1050 },
      { label: 'May', revenue: 42100, guests: 1280 },
      { label: 'Jun', revenue: 38900, guests: 1140 },
      { label: 'Jul', revenue: 44200, guests: 1390 },
      { label: 'Aug', revenue: 47800, guests: 1520 },
      { label: 'Sep', revenue: 43100, guests: 1310 },
      { label: 'Oct', revenue: 51200, guests: 1640 },
      { label: 'Nov', revenue: 48900, guests: 1580 },
      { label: 'Dec', revenue: 56400, guests: 1820 },
    ],
    kpis: {
      revenue:  { value: '$497,600', change: '+22.1%', up: true  },
      avgOrder: { value: '$71.20',   change: '+8.4%',  up: true  },
      turnover: { value: '3.1x /day',change: '+0.6x',  up: true  },
      cancel:   { value: '5.1%',     change: '+0.4%',  up: true  },
    },
    trafficLabel: 'Monthly revenue this year',
    chartTitle:   'This Year — Monthly Revenue',
    yLabels: ['$0', '$15k', '$30k', '$45k', '$60k'],
  },
} as const;

type Period = 'week' | 'month' | 'year';

const CAT_REVENUE = [
  { cat: 'Main Course', pct: 62, color: 'bg-orange-500', textColor: 'text-orange-400', amount: 28940 },
  { cat: 'Drinks',      pct: 18, color: 'bg-purple-500', textColor: 'text-purple-400', amount: 8360  },
  { cat: 'Desserts',    pct: 12, color: 'bg-pink-500',   textColor: 'text-pink-400',   amount: 5580  },
  { cat: 'Starters',    pct: 8,  color: 'bg-blue-500',   textColor: 'text-blue-400',   amount: 3720  },
];

const PEAK_HOURS = [
  { hour: '11am', pct: 15 }, { hour: '12pm', pct: 45 }, { hour: '1pm',  pct: 60 },
  { hour: '2pm',  pct: 30 }, { hour: '3pm',  pct: 12 }, { hour: '4pm',  pct: 10 },
  { hour: '5pm',  pct: 20 }, { hour: '6pm',  pct: 70 }, { hour: '7pm',  pct: 95 },
  { hour: '8pm',  pct: 100},{ hour: '9pm',  pct: 75 }, { hour: '10pm', pct: 40 },
];

export default function AnalyticsPage() {
  const { token } = useAuth();
  const [period, setPeriod] = useState<Period>('month');
  const [animKey, setAnimKey] = useState(0); // forces bar re-animation on period change
  const [menuCount, setMenuCount] = useState(72);
  const [resCount, setResCount]   = useState(248);

  useEffect(() => {
    fetch(`${API}/api/menu`)
      .then(r => r.json()).then(d => setMenuCount(d.length)).catch(() => {});
    fetch(`${API}/api/reservations`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(d => setResCount(d.length || 248)).catch(() => {});
  }, [token]);

  const handlePeriod = (p: Period) => {
    setPeriod(p);
    setAnimKey(k => k + 1); // re-trigger CSS bar animations
  };

  const d = DATA[period];
  const bars = d.bars;
  const maxBar = Math.max(...bars.map(b => b.revenue));
  const maxTraffic = Math.max(...bars.map(b => b.revenue));

  const kpiCards = [
    { label: 'Total Revenue',    ...d.kpis.revenue,  icon: <DollarSign className="w-5 h-5" />, color: 'text-green-400',  bg: 'bg-green-400/10 border-green-400/20'  },
    { label: 'Avg Order Value',  ...d.kpis.avgOrder, icon: <TrendingUp className="w-5 h-5" />, color: 'text-blue-400',   bg: 'bg-blue-400/10 border-blue-400/20'    },
    { label: 'Table Turnover',   ...d.kpis.turnover, icon: <BarChart2 className="w-5 h-5" />,  color: 'text-orange-400', bg: 'bg-orange-400/10 border-orange-400/20' },
    { label: 'Cancellation Rate',...d.kpis.cancel,   icon: <PieChart className="w-5 h-5" />,   color: 'text-purple-400', bg: 'bg-purple-400/10 border-purple-400/20' },
  ];

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Analytics</h2>
          <p className="text-gray-500 text-sm mt-1">Revenue, traffic and performance insights.</p>
        </div>

        {/* Period Toggle */}
        <div className="flex items-center gap-1 bg-white/5 border border-white/8 rounded-xl p-1">
          {(['week', 'month', 'year'] as const).map(p => (
            <button
              key={p}
              onClick={() => handlePeriod(p)}
              className={`px-5 py-2 rounded-lg text-xs font-bold capitalize transition-all duration-200 ${
                period === p
                  ? 'bg-gradient-to-r from-orange-600/80 to-red-500/80 text-white shadow-md shadow-orange-900/30'
                  : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards — update per period */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiCards.map(({ label, value, change, up, icon, color, bg }) => (
          <div key={label} className="bg-[#0F0F0F] border border-white/5 rounded-2xl p-5 hover:-translate-y-0.5 transition-all duration-300">
            <div className={`w-10 h-10 rounded-xl border ${bg} ${color} flex items-center justify-center mb-4`}>{icon}</div>
            <p className="text-white text-2xl font-black transition-all duration-300">{value}</p>
            <p className="text-gray-500 text-xs mt-1">{label}</p>
            <div className={`flex items-center gap-1 mt-2 text-xs font-bold ${up ? 'text-green-400' : 'text-red-400'}`}>
              {up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {change} vs prev {period}
            </div>
          </div>
        ))}
      </div>

      {/* Main Bar Chart */}
      <div className="bg-[#0F0F0F] border border-white/5 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-white font-bold">{d.chartTitle}</h3>
            <p className="text-gray-600 text-xs mt-0.5">{d.trafficLabel}</p>
          </div>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-gradient-to-r from-orange-500 to-red-400 inline-block" />
              Revenue
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-purple-500 inline-block" />
              Guests
            </span>
          </div>
        </div>

        {/* Bars */}
        <div key={animKey} className="flex items-end gap-2 h-52">
          {bars.map(({ label, revenue, guests }, i) => {
            const h = (revenue / maxBar) * 100;
            const gH = (guests / Math.max(...bars.map(b => b.guests))) * 100;
            // highlight current bar (last in week = Sun, last in month = W4, May in year)
            const isCurrent = period === 'year' ? label === 'May'
              : period === 'month' ? label === 'W4'
              : label === 'Sat';
            return (
              <div key={label} className="flex-1 flex flex-col items-center gap-2 group">
                <div className="relative w-full flex items-end justify-center gap-0.5" style={{ height: '176px' }}>
                  {/* Revenue bar */}
                  <div
                    className={`flex-1 rounded-t-lg origin-bottom transition-all duration-700 ease-out ${
                      isCurrent
                        ? 'bg-gradient-to-t from-orange-600 to-orange-400 shadow-lg shadow-orange-900/30'
                        : 'bg-white/10 group-hover:bg-white/20'
                    }`}
                    style={{
                      height: `${h}%`,
                      animation: `growUp 0.6s ease-out ${i * 60}ms both`,
                    }}
                  />
                  {/* Guest bar (smaller, purple) */}
                  <div
                    className="flex-1 rounded-t-lg bg-purple-500/30 group-hover:bg-purple-500/50 origin-bottom transition-all duration-700"
                    style={{
                      height: `${gH}%`,
                      animation: `growUp 0.6s ease-out ${i * 60 + 30}ms both`,
                    }}
                  />
                  {/* Tooltip */}
                  <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-[#1a1a1a] border border-white/10 text-white text-[10px] px-2.5 py-1.5 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl z-10 text-center">
                    <p className="text-orange-400 font-bold">${(revenue / 1000).toFixed(1)}k</p>
                    <p className="text-purple-400">{guests} guests</p>
                  </div>
                </div>
                <span className={`text-[10px] font-bold ${isCurrent ? 'text-orange-400' : 'text-gray-600'}`}>{label}</span>
              </div>
            );
          })}
        </div>

        <div className="flex justify-between text-[10px] text-gray-700 mt-2 px-1">
          {d.yLabels.map(l => <span key={l}>{l}</span>)}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Traffic breakdown */}
        <div className="bg-[#0F0F0F] border border-white/5 rounded-2xl p-6">
          <h3 className="text-white font-bold mb-1">Traffic Breakdown</h3>
          <p className="text-gray-600 text-xs mb-6">{d.trafficLabel}</p>
          <div className="space-y-3" key={animKey}>
            {bars.map(({ label, revenue, guests }, i) => {
              const pct = (revenue / maxTraffic) * 100;
              const isCurrent = period === 'year' ? label === 'May'
                : period === 'month' ? label === 'W4'
                : label === 'Sat';
              return (
                <div key={label} className="flex items-center gap-4">
                  <span className={`text-xs w-9 font-bold shrink-0 ${isCurrent ? 'text-orange-400' : 'text-gray-500'}`}>{label}</span>
                  <div className="flex-1 h-2.5 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ease-out ${isCurrent ? 'bg-gradient-to-r from-orange-500 to-red-400' : 'bg-gradient-to-r from-blue-500 to-purple-400'}`}
                      style={{
                        width: `${pct}%`,
                        animation: `growWidth 0.7s ease-out ${i * 80}ms both`,
                      }}
                    />
                  </div>
                  <span className="text-gray-400 text-xs tabular-nums w-14 text-right">${(revenue / 1000).toFixed(1)}k</span>
                  <span className="text-purple-400 text-xs tabular-nums w-12 text-right">{guests} 👤</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Category Revenue (static — always total) */}
        <div className="bg-[#0F0F0F] border border-white/5 rounded-2xl p-6">
          <h3 className="text-white font-bold mb-1">Revenue by Category</h3>
          <p className="text-gray-600 text-xs mb-6">Share of total revenue</p>

          <div className="flex h-4 rounded-full overflow-hidden gap-0.5 mb-6">
            {CAT_REVENUE.map(({ cat, pct, color }) => (
              <div key={cat} className={`${color} transition-all duration-700`} style={{ width: `${pct}%` }} title={`${cat}: ${pct}%`} />
            ))}
          </div>

          <div className="space-y-4">
            {CAT_REVENUE.map(({ cat, pct, color, textColor, amount }) => (
              <div key={cat} className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${color} shrink-0`} />
                <span className="text-gray-300 text-sm flex-1">{cat}</span>
                <span className={`text-xs font-bold tabular-nums ${textColor}`}>{pct}%</span>
                <span className="text-gray-500 text-xs tabular-nums w-20 text-right">${amount.toLocaleString()}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-white/5 grid grid-cols-2 gap-4">
            <div className="bg-white/[0.03] rounded-xl p-4 text-center">
              <p className="text-2xl font-black text-white">{menuCount}</p>
              <p className="text-gray-600 text-xs mt-1">Menu Items</p>
            </div>
            <div className="bg-white/[0.03] rounded-xl p-4 text-center">
              <p className="text-2xl font-black text-white">{resCount}</p>
              <p className="text-gray-600 text-xs mt-1">Reservations</p>
            </div>
          </div>
        </div>
      </div>

      {/* Peak Hours */}
      <div className="bg-[#0F0F0F] border border-white/5 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-white font-bold">Peak Hours</h3>
            <p className="text-gray-600 text-xs mt-0.5">Average occupancy by hour — consistent across all periods</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-red-500/10 border border-red-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
            <span className="text-red-400 text-xs font-bold">7–9 PM Peak</span>
          </div>
        </div>
        <div className="flex items-end gap-2 h-28">
          {PEAK_HOURS.map(({ hour, pct }, i) => {
            const isPeak = pct >= 90;
            return (
              <div key={hour} className="flex-1 flex flex-col items-center gap-2 group">
                <div className="relative w-full flex items-end" style={{ height: '90px' }}>
                  <div
                    className={`w-full rounded-t-md transition-all duration-500 ${
                      isPeak ? 'bg-gradient-to-t from-red-600 to-orange-400 shadow-md shadow-red-900/40' : 'bg-white/10 group-hover:bg-white/20'
                    }`}
                    style={{ height: `${pct}%`, animation: `growUp 0.5s ease-out ${i * 40}ms both` }}
                  />
                  <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 bg-[#1a1a1a] border border-white/10 text-white text-[9px] px-1.5 py-0.5 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-10">
                    {pct}% full
                  </div>
                </div>
                <span className={`text-[9px] font-bold ${isPeak ? 'text-orange-400' : 'text-gray-700'}`}>{hour}</span>
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-6 mt-5 pt-4 border-t border-white/5">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <div className="w-3 h-3 rounded-sm bg-gradient-to-t from-red-600 to-orange-400" />
            Peak (≥90% occupancy)
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <div className="w-3 h-3 rounded-sm bg-white/15" />
            Regular hours
          </div>
          <div className="ml-auto text-xs text-gray-600">
            Avg peak revenue: <span className="text-orange-400 font-bold">$1,820/hr</span>
          </div>
        </div>
      </div>

      {/* Keyframe animations */}
      <style>{`
        @keyframes growUp {
          from { transform: scaleY(0); opacity: 0; }
          to   { transform: scaleY(1); opacity: 1; }
        }
        @keyframes growWidth {
          from { width: 0%; }
        }
      `}</style>
    </div>
  );
}
