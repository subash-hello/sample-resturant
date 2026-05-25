import React, { useEffect, useState } from 'react';
import { Calendar, Search, Users, Mail, Clock, Check, X, ChevronDown, Trash2, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface Reservation {
  _id: string; name: string; email: string;
  date: string; guests: number; message?: string; createdAt?: string;
  status?: 'Pending' | 'Confirmed' | 'Cancelled';
}

const API = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const STATUS_STYLES = {
  Pending:   'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  Confirmed: 'text-green-400 bg-green-400/10 border-green-400/20',
  Cancelled: 'text-red-400 bg-red-400/10 border-red-400/20',
};

/* Merge mock and real data */
const MOCK: Reservation[] = [
  { _id: 'm1', name: 'Emily Richardson', email: 'emily.r@email.com', date: '2026-05-23', guests: 4, message: 'Anniversary dinner — please arrange flowers.', createdAt: '2026-05-22T06:00:00Z', status: 'Confirmed' },
  { _id: 'm2', name: 'James & Priya Kapoor', email: 'james.k@email.com', date: '2026-05-23', guests: 2, message: 'Window table preferred.', createdAt: '2026-05-22T07:30:00Z', status: 'Pending' },
  { _id: 'm3', name: 'David Mitchell', email: 'david.m@email.com', date: '2026-05-24', guests: 6, message: 'Corporate dinner, need private room.', createdAt: '2026-05-21T18:00:00Z', status: 'Confirmed' },
  { _id: 'm4', name: 'Sophia Chen', email: 's.chen@email.com', date: '2026-05-25', guests: 3, message: '', createdAt: '2026-05-21T14:00:00Z', status: 'Pending' },
  { _id: 'm5', name: 'Oliver Hawkins', email: 'o.hawkins@email.com', date: '2026-05-26', guests: 8, message: 'Birthday — cake arrangement needed.', createdAt: '2026-05-20T10:00:00Z', status: 'Cancelled' },
  { _id: 'm6', name: 'Aisha Patel', email: 'a.patel@email.com', date: '2026-05-27', guests: 2, message: 'Vegetarian menu preferred.', createdAt: '2026-05-20T09:00:00Z', status: 'Confirmed' },
  { _id: 'm7', name: 'Michael Torres', email: 'm.torres@email.com', date: '2026-05-28', guests: 5, message: 'Gluten-free options required.', createdAt: '2026-05-19T16:00:00Z', status: 'Pending' },
  { _id: 'm8', name: 'Charlotte Webb', email: 'c.webb@email.com', date: '2026-05-29', guests: 2, message: 'Proposal night — champagne please!', createdAt: '2026-05-19T11:00:00Z', status: 'Confirmed' },
];

export default function ReservationsManager() {
  const { token } = useAuth();
  const [reservations, setReservations] = useState<Reservation[]>(MOCK);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<'All' | 'Pending' | 'Confirmed' | 'Cancelled'>('All');
  const [selected, setSelected] = useState<Reservation | null>(null);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 3000);
  };

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API}/api/reservations`, { headers: { Authorization: `Bearer ${token}` } });
        if (res.ok) {
          const data: Reservation[] = await res.json();
          const enriched = data.map(r => ({ ...r, status: r.status || 'Pending' as const }));
          setReservations(enriched.length > 0 ? enriched : MOCK);
        }
      } catch { /* use mock */ }
      setLoading(false);
    };
    load();
  }, [token]);

  const updateStatus = (id: string, status: Reservation['status']) => {
    setReservations(prev => prev.map(r => r._id === id ? { ...r, status } : r));
    showToast(`Reservation marked as ${status}`);
    if (selected?._id === id) setSelected(prev => prev ? { ...prev, status } : null);
  };

  const deleteRes = (id: string) => {
    setReservations(prev => prev.filter(r => r._id !== id));
    showToast('Reservation removed');
    setSelected(null);
  };

  const filtered = reservations.filter(r => {
    const matchSearch = r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.email.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'All' || r.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const counts = {
    All: reservations.length,
    Pending: reservations.filter(r => r.status === 'Pending').length,
    Confirmed: reservations.filter(r => r.status === 'Confirmed').length,
    Cancelled: reservations.filter(r => r.status === 'Cancelled').length,
  };

  return (
    <div className="space-y-6 pb-10 relative">
      {/* Toast */}
      {message && (
        <div className={`fixed top-6 right-6 z-50 px-5 py-3 rounded-xl shadow-2xl text-white text-sm font-semibold flex items-center gap-2 ${message.type === 'success' ? 'bg-green-700' : 'bg-red-700'}`}>
          {message.type === 'success' ? <Check className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
          {message.text}
        </div>
      )}

      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white">Reservations</h2>
        <p className="text-gray-500 text-sm mt-1">Manage all incoming table reservations.</p>
      </div>

      {/* Stat pills */}
      <div className="flex flex-wrap gap-3">
        {(['All', 'Pending', 'Confirmed', 'Cancelled'] as const).map(s => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-semibold transition-all duration-200 ${
              filterStatus === s
                ? 'bg-white/10 border-white/20 text-white'
                : 'bg-white/[0.03] border-white/5 text-gray-500 hover:border-white/15 hover:text-gray-300'
            }`}
          >
            {s}
            <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${
              s === 'Pending' ? 'bg-yellow-400/15 text-yellow-400' :
              s === 'Confirmed' ? 'bg-green-400/15 text-green-400' :
              s === 'Cancelled' ? 'bg-red-400/15 text-red-400' :
              'bg-white/10 text-gray-400'
            }`}>{counts[s]}</span>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
        <input
          value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search by name or email..."
          className="w-full bg-white/5 border border-white/8 text-white rounded-xl pl-11 pr-4 py-2.5 text-sm outline-none focus:border-orange-500/50 transition placeholder-gray-700"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Table */}
        <div className="xl:col-span-2 bg-[#0F0F0F] border border-white/5 rounded-2xl overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-2 border-orange-500/20 border-t-orange-500 rounded-full animate-spin" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-600">
              <Calendar className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="font-semibold">No reservations found</p>
              <p className="text-sm mt-1">Try adjusting your search or filters.</p>
            </div>
          ) : (
            <div className="divide-y divide-white/5">
              {/* Header row */}
              <div className="grid grid-cols-[1fr_auto_auto_auto] gap-4 px-6 py-3 text-[10px] font-bold text-gray-600 uppercase tracking-widest">
                <span>Guest</span>
                <span className="text-center">Date</span>
                <span className="text-center">Guests</span>
                <span className="text-center">Status</span>
              </div>

              {filtered.map(r => (
                <div
                  key={r._id}
                  onClick={() => setSelected(r)}
                  className={`grid grid-cols-[1fr_auto_auto_auto] gap-4 px-6 py-4 cursor-pointer transition-all duration-200 hover:bg-white/[0.03] items-center ${selected?._id === r._id ? 'bg-white/[0.05] border-l-2 border-orange-500' : ''}`}
                >
                  <div className="min-w-0">
                    <p className="text-white font-semibold text-sm truncate">{r.name}</p>
                    <p className="text-gray-600 text-xs truncate">{r.email}</p>
                  </div>
                  <div className="text-center shrink-0">
                    <p className="text-gray-300 text-xs font-medium tabular-nums">
                      {new Date(r.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </p>
                    <p className="text-gray-600 text-[10px]">
                      {new Date(r.date).getFullYear()}
                    </p>
                  </div>
                  <div className="text-center shrink-0">
                    <div className="flex items-center justify-center gap-1 text-gray-400 text-xs">
                      <Users className="w-3 h-3" />
                      {r.guests}
                    </div>
                  </div>
                  <div className="shrink-0">
                    <span className={`px-2.5 py-1 rounded-full border text-[10px] font-bold ${STATUS_STYLES[r.status || 'Pending']}`}>
                      {r.status || 'Pending'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Detail Panel */}
        <div className="bg-[#0F0F0F] border border-white/5 rounded-2xl p-6">
          {selected ? (
            <div className="space-y-6">
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500/30 to-purple-500/30 flex items-center justify-center text-white font-black text-sm">
                  {selected.name.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase()}
                </div>
                <span className={`px-2.5 py-1 rounded-full border text-[10px] font-bold ${STATUS_STYLES[selected.status || 'Pending']}`}>
                  {selected.status || 'Pending'}
                </span>
              </div>

              <div>
                <h4 className="text-white font-bold text-lg">{selected.name}</h4>
                <p className="text-gray-500 text-sm">{selected.email}</p>
              </div>

              <div className="space-y-4 text-sm">
                {[
                  { icon: <Calendar className="w-4 h-4 text-[#D4AF37]" />, label: 'Date', val: new Date(selected.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) },
                  { icon: <Users className="w-4 h-4 text-[#D4AF37]" />, label: 'Guests', val: `${selected.guests} ${selected.guests === 1 ? 'guest' : 'guests'}` },
                  { icon: <Clock className="w-4 h-4 text-[#D4AF37]" />, label: 'Booked', val: selected.createdAt ? new Date(selected.createdAt).toLocaleString() : 'Recently' },
                ].map(({ icon, label, val }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center shrink-0">{icon}</div>
                    <div>
                      <p className="text-gray-600 text-[10px] uppercase tracking-widest font-bold">{label}</p>
                      <p className="text-gray-200 text-sm mt-0.5">{val}</p>
                    </div>
                  </div>
                ))}
              </div>

              {selected.message && (
                <div className="bg-white/[0.03] border border-white/8 rounded-xl p-4">
                  <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-2 flex items-center gap-1.5"><Mail className="w-3 h-3" /> Special Requests</p>
                  <p className="text-gray-300 text-xs leading-relaxed">{selected.message}</p>
                </div>
              )}

              {/* Actions */}
              <div className="space-y-2 pt-2 border-t border-white/5">
                <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-3">Update Status</p>
                <div className="grid grid-cols-2 gap-2">
                  <button onClick={() => updateStatus(selected._id, 'Confirmed')}
                    className="flex items-center justify-center gap-1.5 bg-green-500/10 hover:bg-green-500/20 text-green-400 border border-green-500/20 rounded-xl py-2.5 text-xs font-bold transition active:scale-95">
                    <Check className="w-3.5 h-3.5" /> Confirm
                  </button>
                  <button onClick={() => updateStatus(selected._id, 'Cancelled')}
                    className="flex items-center justify-center gap-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl py-2.5 text-xs font-bold transition active:scale-95">
                    <X className="w-3.5 h-3.5" /> Cancel
                  </button>
                </div>
                <button onClick={() => updateStatus(selected._id, 'Pending')}
                  className="w-full flex items-center justify-center gap-1.5 bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-400 border border-yellow-500/20 rounded-xl py-2.5 text-xs font-bold transition active:scale-95">
                  <Clock className="w-3.5 h-3.5" /> Mark Pending
                </button>
                <button onClick={() => deleteRes(selected._id)}
                  className="w-full flex items-center justify-center gap-1.5 bg-white/[0.03] hover:bg-red-500/10 text-gray-500 hover:text-red-400 border border-white/5 rounded-xl py-2.5 text-xs font-bold transition mt-2">
                  <Trash2 className="w-3.5 h-3.5" /> Remove Reservation
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full py-20 text-center">
              <Calendar className="w-12 h-12 text-gray-700 mb-4" />
              <p className="text-gray-500 font-semibold text-sm">Select a reservation</p>
              <p className="text-gray-700 text-xs mt-1">Click any row to see details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
