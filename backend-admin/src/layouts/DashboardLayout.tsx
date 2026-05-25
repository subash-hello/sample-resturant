import { useState, useRef, useEffect } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard, UtensilsCrossed, Users, Calendar,
  BarChart2, Settings, LogOut, ChevronRight, Menu, X, Bell,
  Star, AlertCircle, Clock, Trash2, Check,
} from 'lucide-react';

interface Notification {
  id: number;
  type: 'reservation' | 'review' | 'menu' | 'staff' | 'alert';
  title: string;
  body: string;
  time: string;
  read: boolean;
}

const INITIAL_NOTIFICATIONS: Notification[] = [
  { id: 1, type: 'reservation', title: 'New Reservation', body: 'Emily Richardson booked a table for 4 on May 23rd at 7:00 PM.', time: '2 min ago', read: false },
  { id: 2, type: 'review', title: '5-Star Review Received', body: '"Absolutely phenomenal — best fine dining experience in the city!" — James K.', time: '18 min ago', read: false },
  { id: 3, type: 'reservation', title: 'Reservation Cancelled', body: 'Oliver Hawkins cancelled his booking for May 26 (8 guests).', time: '1 hr ago', read: false },
  { id: 4, type: 'menu', title: 'Menu Item Updated', body: 'A5 Wagyu Striploin price updated to $120.00 by admin.', time: '3 hr ago', read: true },
  { id: 5, type: 'staff', title: 'Staff Schedule Updated', body: 'Weekend roster has been updated. 3 staff members reassigned.', time: '5 hr ago', read: true },
  { id: 6, type: 'alert', title: 'Low Stock Alert', body: 'Lobster bisque ingredients running low — consider restocking.', time: '1 day ago', read: true },
  { id: 7, type: 'reservation', title: 'VIP Booking', body: 'Sophia Chen reserved the private dining room for 10 guests on May 25.', time: '1 day ago', read: true },
];

const NOTIF_ICONS: Record<Notification['type'], JSX.Element> = {
  reservation: <Calendar className="w-4 h-4" />,
  review:      <Star className="w-4 h-4" />,
  menu:        <UtensilsCrossed className="w-4 h-4" />,
  staff:       <Users className="w-4 h-4" />,
  alert:       <AlertCircle className="w-4 h-4" />,
};

const NOTIF_COLORS: Record<Notification['type'], string> = {
  reservation: 'bg-blue-500/15 text-blue-400 border-blue-500/20',
  review:      'bg-yellow-500/15 text-yellow-400 border-yellow-500/20',
  menu:        'bg-orange-500/15 text-orange-400 border-orange-500/20',
  staff:       'bg-purple-500/15 text-purple-400 border-purple-500/20',
  alert:       'bg-red-500/15 text-red-400 border-red-500/20',
};

export default function DashboardLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const notifRef = useRef<HTMLDivElement>(null);

  const unread = notifications.filter(n => !n.read).length;

  // Close panel when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifs(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  const markRead = (id: number) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  const deleteNotif = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications(prev => prev.filter(n => n.id !== id));
  };
  const clearAll = () => setNotifications([]);

  const handleLogout = () => { logout(); navigate('/login'); };

  const navGroups = [
    {
      label: 'Overview',
      items: [
        { to: '/dashboard', icon: <LayoutDashboard className="w-5 h-5" />, label: 'Dashboard', exact: true },
        { to: '/dashboard/analytics', icon: <BarChart2 className="w-5 h-5" />, label: 'Analytics' },
      ],
    },
    {
      label: 'Manage',
      items: [
        { to: '/dashboard/menu', icon: <UtensilsCrossed className="w-5 h-5" />, label: 'Menu Manager' },
        { to: '/dashboard/reservations', icon: <Calendar className="w-5 h-5" />, label: 'Reservations' },
        { to: '/dashboard/staff', icon: <Users className="w-5 h-5" />, label: 'Staff' },
      ],
    },
    {
      label: 'System',
      items: [
        { to: '/dashboard/settings', icon: <Settings className="w-5 h-5" />, label: 'Settings' },
      ],
    },
  ];

  const allItems = navGroups.flatMap(g => g.items);
  const currentLabel = allItems.find(item =>
    item.exact ? location.pathname === item.to : location.pathname.startsWith(item.to) && item.to !== '/dashboard'
  )?.label || (location.pathname === '/dashboard' ? 'Dashboard' : 'Dashboard');

  return (
    <div className="h-screen flex bg-[#050505] font-sans overflow-hidden text-gray-300">
      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden" onClick={() => setIsMobileMenuOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-[#0A0A0A] border-r border-white/5 flex flex-col shrink-0 transition-transform duration-300 lg:static lg:translate-x-0
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Logo */}
        <div className="h-16 flex items-center px-5 border-b border-white/5 gap-3 shrink-0">
          <div className="w-9 h-9 bg-gradient-to-tr from-red-600 to-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-red-900/40 shrink-0">
            <span className="text-white font-bold italic text-xl font-serif pt-0.5">R</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white font-bold text-sm leading-tight tracking-tight truncate">Royal Spice</p>
            <p className="text-gray-600 text-[10px] font-medium uppercase tracking-wider">Management</p>
          </div>
          <button className="ml-auto lg:hidden p-1.5 text-gray-600 hover:text-white transition" onClick={() => setIsMobileMenuOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto">
          {navGroups.map(({ label, items }) => (
            <div key={label}>
              <p className="px-3 text-[10px] font-bold text-gray-700 uppercase tracking-[0.2em] mb-2">{label}</p>
              <div className="space-y-1">
                {items.map(({ to, icon, label: itemLabel, exact }) => {
                  const isActive = exact
                    ? location.pathname === to
                    : location.pathname.startsWith(to) && to !== '/dashboard';
                  const dashboardActive = to === '/dashboard' && location.pathname === '/dashboard';
                  const active = isActive || dashboardActive;

                  return (
                    <NavLink
                      key={to}
                      to={to}
                      end={exact}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 group ${
                        active
                          ? 'bg-gradient-to-r from-red-600/15 to-orange-500/10 text-white border border-red-600/20'
                          : 'text-gray-500 hover:bg-white/5 hover:text-gray-200'
                      }`}
                    >
                      <span className={`transition-colors ${active ? 'text-orange-400' : 'text-gray-600 group-hover:text-gray-400'}`}>
                        {icon}
                      </span>
                      <span className="flex-1">{itemLabel}</span>
                      {active && <ChevronRight className="w-3.5 h-3.5 text-orange-400/60" />}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* User */}
        <div className="p-3 border-t border-white/5">
          <div className="flex items-center gap-3 px-3 py-2.5 mb-1 rounded-xl bg-white/[0.03] border border-white/5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500/30 to-red-500/30 border border-white/10 flex items-center justify-center shrink-0">
              <span className="text-white text-xs font-bold">SB</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs font-bold truncate">Subash B.</p>
              <p className="text-gray-600 text-[10px] truncate">Owner / Administrator</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-semibold text-gray-600 hover:text-red-400 hover:bg-red-900/10 rounded-xl transition-all duration-200"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-16 bg-[#0A0A0A]/80 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-5 lg:px-8 shrink-0 z-30">
          <div className="flex items-center gap-4">
            <button className="lg:hidden p-2 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition" onClick={() => setIsMobileMenuOpen(true)}>
              <Menu className="w-5 h-5 text-white" />
            </button>
            <div>
              <h1 className="text-white font-bold text-lg tracking-tight">{currentLabel}</h1>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">System Operational</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Notification Bell */}
            <div className="relative hidden md:block" ref={notifRef}>
              <button
                onClick={() => { setShowNotifs(v => !v); if (!showNotifs) markAllRead(); }}
                className={`relative p-2 rounded-xl border transition-all duration-200 ${
                  showNotifs
                    ? 'bg-white/10 border-white/15 text-white'
                    : 'bg-white/5 border-white/5 text-gray-500 hover:text-white hover:bg-white/10'
                }`}
              >
                <Bell className="w-4 h-4" />
                {unread > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-[9px] font-black text-white shadow-lg shadow-red-900/50">
                    {unread > 9 ? '9+' : unread}
                  </span>
                )}
              </button>

              {/* Dropdown Panel */}
              {showNotifs && (
                <div className="absolute right-0 top-full mt-3 w-96 bg-[#111] border border-white/10 rounded-2xl shadow-2xl shadow-black/60 z-50 overflow-hidden">
                  {/* Header */}
                  <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-[#D4AF37]" />
                      <span className="text-white font-bold text-sm">Notifications</span>
                      {unread > 0 && (
                        <span className="px-1.5 py-0.5 bg-red-500/15 border border-red-500/20 text-red-400 text-[10px] font-bold rounded-full">
                          {unread} new
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {notifications.length > 0 && (
                        <button
                          onClick={markAllRead}
                          className="flex items-center gap-1 text-[10px] font-bold text-gray-500 hover:text-[#D4AF37] transition"
                        >
                          <Check className="w-3 h-3" /> Mark all read
                        </button>
                      )}
                      {notifications.length > 0 && (
                        <button
                          onClick={clearAll}
                          className="flex items-center gap-1 text-[10px] font-bold text-gray-500 hover:text-red-400 transition ml-2"
                        >
                          <Trash2 className="w-3 h-3" /> Clear
                        </button>
                      )}
                    </div>
                  </div>

                  {/* List */}
                  <div className="max-h-[420px] overflow-y-auto divide-y divide-white/5">
                    {notifications.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-16 text-center px-6">
                        <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center mb-4">
                          <Bell className="w-6 h-6 text-gray-700" />
                        </div>
                        <p className="text-gray-500 font-semibold text-sm">All caught up!</p>
                        <p className="text-gray-700 text-xs mt-1">No new notifications at the moment.</p>
                      </div>
                    ) : (
                      notifications.map(n => (
                        <div
                          key={n.id}
                          onClick={() => markRead(n.id)}
                          className={`group flex items-start gap-3 px-5 py-4 cursor-pointer transition-colors hover:bg-white/[0.04] ${
                            !n.read ? 'bg-white/[0.02]' : ''
                          }`}
                        >
                          {/* Icon */}
                          <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 ${NOTIF_COLORS[n.type]}`}>
                            {NOTIF_ICONS[n.type]}
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <p className={`text-sm font-semibold leading-tight ${
                                !n.read ? 'text-white' : 'text-gray-400'
                              }`}>
                                {n.title}
                              </p>
                              <button
                                onClick={(e) => deleteNotif(n.id, e)}
                                className="shrink-0 opacity-0 group-hover:opacity-100 p-1 rounded-lg hover:bg-white/10 text-gray-600 hover:text-gray-300 transition-all"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                            <p className="text-gray-500 text-xs leading-relaxed mt-0.5 line-clamp-2">{n.body}</p>
                            <div className="flex items-center gap-2 mt-1.5">
                              <Clock className="w-2.5 h-2.5 text-gray-700" />
                              <span className="text-gray-700 text-[10px]">{n.time}</span>
                              {!n.read && (
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 ml-auto" />
                              )}
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Footer */}
                  {notifications.length > 0 && (
                    <div className="px-5 py-3 border-t border-white/5 bg-white/[0.02]">
                      <button
                        onClick={() => { setShowNotifs(false); navigate('/dashboard/reservations'); }}
                        className="w-full text-center text-xs font-bold text-gray-500 hover:text-[#D4AF37] transition py-1"
                      >
                        View Reservations →
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="hidden md:block w-px h-6 bg-white/8 mx-1" />
            <a
              href="http://localhost:3000"
              target="_blank"
              className="bg-white/5 hover:bg-white/10 text-white text-xs font-bold px-4 py-2 rounded-xl border border-white/8 transition flex items-center gap-1.5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
              View Site
            </a>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-5 lg:p-8 bg-[#050505] relative">
          <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-red-900/3 blur-[120px] pointer-events-none rounded-full" />
          <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-orange-900/3 blur-[100px] pointer-events-none rounded-full" />
          <div className="relative z-10 max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
