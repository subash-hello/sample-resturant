import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp, Users, Calendar, UtensilsCrossed, ArrowUpRight,
  Clock, Star, CheckCircle, XCircle, AlertCircle, ChevronRight,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface Reservation {
  _id: string; name: string; email: string;
  date: string; guests: number; message?: string; createdAt?: string;
}
interface MenuItem { _id: string; name: string; category: string; price: number; }

const API = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

/* tiny animated count-up hook */
function useCountUp(target: number, duration = 1200) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const id = setInterval(() => {
      start += step;
      if (start >= target) { setVal(target); clearInterval(id); }
      else setVal(Math.floor(start));
    }, 16);
    return () => clearInterval(id);
  }, [target, duration]);
  return val;
}

const ACTIVITY = [
  { icon: <CheckCircle className="w-4 h-4 text-green-400" />, text: 'New reservation from Sarah M.', time: '2 min ago', color: 'bg-green-400/10' },
  { icon: <UtensilsCrossed className="w-4 h-4 text-orange-400" />, text: 'Menu item "Beef Wellington" updated', time: '18 min ago', color: 'bg-orange-400/10' },
  { icon: <Users className="w-4 h-4 text-blue-400" />, text: 'Staff schedule updated for weekend', time: '1 hr ago', color: 'bg-blue-400/10' },
  { icon: <Star className="w-4 h-4 text-yellow-400" />, text: 'New 5-star review received', time: '3 hr ago', color: 'bg-yellow-400/10' },
  { icon: <CheckCircle className="w-4 h-4 text-green-400" />, text: 'Table #12 reservation confirmed', time: '4 hr ago', color: 'bg-green-400/10' },
  { icon: <XCircle className="w-4 h-4 text-red-400" />, text: 'Reservation cancelled by James K.', time: '5 hr ago', color: 'bg-red-400/10' },
];

const TOP_ITEMS = [
  { name: 'A5 Wagyu Striploin', orders: 142, revenue: 17040, trend: '+12%' },
  { name: 'Truffle Tagliatelle', orders: 118, revenue: 4130, trend: '+8%' },
  { name: 'Lobster Thermidor', orders: 96, revenue: 9120, trend: '+21%' },
  { name: 'Gold Tiramisu', orders: 203, revenue: 5684, trend: '+5%' },
  { name: 'Royal Signature Cocktail', orders: 289, revenue: 4624, trend: '+17%' },
];

export default function OverviewPage() {
  const { token } = useAuth();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resRes, menuRes] = await Promise.all([
          fetch(`${API}/api/reservations`, { headers: { Authorization: `Bearer ${token}` } }),
          fetch(`${API}/api/menu`),
        ]);
        if (resRes.ok) setReservations(await resRes.json());
        if (menuRes.ok) setMenuItems(await menuRes.json());
      } catch { /* offline */ }
      setLoading(false);
    };
    fetchData();
  }, [token]);

  const totalRes = useCountUp(reservations.length || 24);
  const totalMenu = useCountUp(menuItems.length || 72);
  const totalRevenue = useCountUp(48920);
  const totalGuests = useCountUp(1284);

  const today = new Date().toISOString().split('T')[0];
  const todayRes = reservations.filter(r => r.date === today);
  const recentRes = reservations.slice(0, 5);

  const stats = [
    {
      label: 'Monthly Revenue',
      value: `$${totalRevenue.toLocaleString()}`,
      sub: '+18% vs last month',
      icon: <TrendingUp className="w-6 h-6" />,
      gradient: 'from-green-500/20 to-emerald-500/5',
      border: 'border-green-500/20',
      text: 'text-green-400',
      iconBg: 'bg-green-500/10',
    },
    {
      label: 'Reservations',
      value: totalRes,
      sub: `${todayRes.length} today`,
      icon: <Calendar className="w-6 h-6" />,
      gradient: 'from-blue-500/20 to-cyan-500/5',
      border: 'border-blue-500/20',
      text: 'text-blue-400',
      iconBg: 'bg-blue-500/10',
    },
    {
      label: 'Guests Served',
      value: totalGuests.toLocaleString(),
      sub: 'This month',
      icon: <Users className="w-6 h-6" />,
      gradient: 'from-purple-500/20 to-pink-500/5',
      border: 'border-purple-500/20',
      text: 'text-purple-400',
      iconBg: 'bg-purple-500/10',
    },
    {
      label: 'Menu Items',
      value: totalMenu,
      sub: 'Across 4 categories',
      icon: <UtensilsCrossed className="w-6 h-6" />,
      gradient: 'from-orange-500/20 to-red-500/5',
      border: 'border-orange-500/20',
      text: 'text-orange-400',
      iconBg: 'bg-orange-500/10',
    },
  ];

  const catCounts = ['Starters', 'Main Course', 'Desserts', 'Drinks'].map(cat => ({
    cat,
    count: menuItems.filter(m => m.category === cat).length,
    total: menuItems.length || 1,
  }));

  return (
    <div className="space-y-8 pb-10">
      {/* Welcome */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tight">
            Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'} 👋
          </h2>
          <p className="text-gray-500 mt-1 text-sm">Here's what's happening at Royal Spice today.</p>
        </div>
        <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/8 text-xs text-gray-400">
          <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map(({ label, value, sub, icon, gradient, border, text, iconBg }) => (
          <div key={label} className={`relative bg-gradient-to-br ${gradient} border ${border} rounded-2xl p-6 overflow-hidden group hover:-translate-y-1 transition-all duration-300`}>
            <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl opacity-20 bg-white pointer-events-none" />
            <div className={`w-12 h-12 ${iconBg} rounded-xl flex items-center justify-center ${text} mb-4`}>
              {icon}
            </div>
            <p className={`text-3xl font-black ${text}`}>{value}</p>
            <p className="text-white font-semibold text-sm mt-1">{label}</p>
            <p className="text-gray-500 text-xs mt-0.5">{sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Top Selling Items */}
        <div className="xl:col-span-2 bg-[#0F0F0F] border border-white/5 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-white font-bold text-base">Top Selling Items</h3>
              <p className="text-gray-600 text-xs mt-0.5">Based on this month's orders</p>
            </div>
            <Link to="/dashboard/menu" className="text-xs text-orange-400 hover:text-orange-300 flex items-center gap-1 transition">
              Manage Menu <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-4">
            {TOP_ITEMS.map((item, i) => {
              const maxOrders = TOP_ITEMS[0].orders;
              const pct = (item.orders / maxOrders) * 100;
              return (
                <div key={item.name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-3">
                      <span className="text-gray-600 text-xs font-bold w-4">#{i + 1}</span>
                      <span className="text-gray-200 text-sm font-medium">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <span className="text-green-400 text-xs font-bold">{item.trend}</span>
                      <span className="text-gray-400 text-xs tabular-nums">{item.orders} orders</span>
                      <span className="text-orange-400 text-xs font-bold tabular-nums w-20 text-right">${item.revenue.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-orange-500 to-red-500 transition-all duration-1000"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Menu by Category */}
        <div className="bg-[#0F0F0F] border border-white/5 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-white font-bold text-base">Menu Breakdown</h3>
              <p className="text-gray-600 text-xs mt-0.5">{menuItems.length} items total</p>
            </div>
          </div>
          <div className="space-y-5">
            {catCounts.map(({ cat, count, total }) => {
              const pct = Math.round((count / total) * 100);
              const colors: Record<string, string> = {
                Starters: 'from-blue-500 to-cyan-400',
                'Main Course': 'from-orange-500 to-red-400',
                Desserts: 'from-pink-500 to-rose-400',
                Drinks: 'from-purple-500 to-violet-400',
              };
              return (
                <div key={cat}>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-gray-300 text-sm">{cat}</span>
                    <span className="text-gray-500 text-xs">{count} items · {pct}%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full bg-gradient-to-r ${colors[cat]} transition-all duration-1000`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick score */}
          <div className="mt-8 pt-6 border-t border-white/5">
            <p className="text-[10px] text-gray-600 uppercase tracking-widest mb-3">Restaurant Score</p>
            <div className="flex items-end gap-3">
              <p className="text-4xl font-black text-[#D4AF37]">4.9</p>
              <div className="pb-1">
                <div className="flex gap-0.5 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 text-xs">2,400+ reviews</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Recent Reservations */}
        <div className="bg-[#0F0F0F] border border-white/5 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-white font-bold text-base">Recent Reservations</h3>
              <p className="text-gray-600 text-xs mt-0.5">{todayRes.length} booked for today</p>
            </div>
            <Link to="/dashboard/reservations" className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 transition">
              View All <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="w-8 h-8 border-2 border-orange-500/20 border-t-orange-500 rounded-full animate-spin" />
            </div>
          ) : recentRes.length === 0 ? (
            <div className="text-center py-10 text-gray-600 text-sm">
              <Calendar className="w-10 h-10 mx-auto mb-3 opacity-30" />
              No reservations yet
            </div>
          ) : (
            <div className="space-y-3">
              {recentRes.map((r) => (
                <div key={r._id} className="flex items-center gap-4 p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500/30 to-purple-500/30 flex items-center justify-center shrink-0 text-white font-bold text-xs">
                    {r.name.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-semibold truncate">{r.name}</p>
                    <p className="text-gray-600 text-xs">{r.date} · {r.guests} guests</p>
                  </div>
                  <span className="px-2 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-[10px] font-bold shrink-0">
                    Confirmed
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Activity Feed */}
        <div className="bg-[#0F0F0F] border border-white/5 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-white font-bold text-base">Activity Feed</h3>
              <p className="text-gray-600 text-xs mt-0.5">Latest system events</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-600">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Live
            </div>
          </div>
          <div className="space-y-3">
            {ACTIVITY.map(({ icon, text, time, color }, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <div className={`w-8 h-8 ${color} rounded-lg flex items-center justify-center shrink-0`}>{icon}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-300 text-xs leading-relaxed">{text}</p>
                  <p className="text-gray-600 text-[10px] mt-0.5">{time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-[#0F0F0F] border border-white/5 rounded-2xl p-6">
        <h3 className="text-white font-bold text-base mb-5">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Add Menu Item', to: '/dashboard/menu', icon: '🍽️', color: 'hover:border-orange-500/40 hover:bg-orange-500/5' },
            { label: 'Manage Staff', to: '/dashboard/staff', icon: '👥', color: 'hover:border-blue-500/40 hover:bg-blue-500/5' },
            { label: 'View Reservations', to: '/dashboard/reservations', icon: '📅', color: 'hover:border-green-500/40 hover:bg-green-500/5' },
            { label: 'Analytics', to: '/dashboard/analytics', icon: '📊', color: 'hover:border-purple-500/40 hover:bg-purple-500/5' },
          ].map(({ label, to, icon, color }) => (
            <Link key={label} to={to} className={`flex flex-col items-center gap-3 p-5 rounded-xl border border-white/5 ${color} transition-all duration-300 group text-center cursor-pointer`}>
              <span className="text-3xl group-hover:scale-110 transition-transform duration-300">{icon}</span>
              <span className="text-gray-300 text-xs font-semibold">{label}</span>
              <ChevronRight className="w-3.5 h-3.5 text-gray-600 group-hover:text-gray-400 transition" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
