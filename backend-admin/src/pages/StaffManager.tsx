import React, { useState } from 'react';
import { Users, Plus, Pencil, Trash2, Search, ChevronDown, X, UserCheck, Clock, Star } from 'lucide-react';

interface StaffMember {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  phone: string;
  status: 'Active' | 'On Leave' | 'Part-Time';
  startDate: string;
  avatar: string;
  rating: number;
}

const DEPARTMENTS = ['Kitchen', 'Front of House', 'Management', 'Bar', 'Pastry'];
const ROLES = ['Executive Chef', 'Sous Chef', 'Line Cook', 'Pastry Chef', 'Waiter', 'Bartender', 'Host', 'Manager', 'Dishwasher'];
const STATUSES: Array<'Active' | 'On Leave' | 'Part-Time'> = ['Active', 'On Leave', 'Part-Time'];

const STATUS_COLORS = {
  'Active': 'text-green-400 bg-green-400/10 border-green-400/20',
  'On Leave': 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  'Part-Time': 'text-blue-400 bg-blue-400/10 border-blue-400/20',
};

const DEPT_COLORS: Record<string, string> = {
  Kitchen: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  'Front of House': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  Management: 'bg-red-500/10 text-red-400 border-red-500/20',
  Bar: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  Pastry: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
};

const AVATAR_COLORS = [
  'from-red-500 to-orange-500',
  'from-purple-500 to-blue-500',
  'from-green-500 to-teal-500',
  'from-pink-500 to-rose-500',
  'from-yellow-500 to-orange-500',
  'from-cyan-500 to-blue-500',
];

const INITIAL_STAFF: StaffMember[] = [
  { id: '1', name: 'Marco Rossi', role: 'Executive Chef', department: 'Kitchen', email: 'marco@royalspice.com', phone: '+1 (555) 101-0001', status: 'Active', startDate: '2018-03-15', avatar: 'MR', rating: 5 },
  { id: '2', name: 'Amara Osei', role: 'Pastry Chef', department: 'Pastry', email: 'amara@royalspice.com', phone: '+1 (555) 101-0002', status: 'Active', startDate: '2019-07-22', avatar: 'AO', rating: 5 },
  { id: '3', name: 'Yuki Tanaka', role: 'Sous Chef', department: 'Kitchen', email: 'yuki@royalspice.com', phone: '+1 (555) 101-0003', status: 'Active', startDate: '2020-01-10', avatar: 'YT', rating: 4 },
  { id: '4', name: 'Sofia Petrov', role: 'Manager', department: 'Management', email: 'sofia@royalspice.com', phone: '+1 (555) 101-0004', status: 'Active', startDate: '2017-09-01', avatar: 'SP', rating: 5 },
  { id: '5', name: 'James Okafor', role: 'Bartender', department: 'Bar', email: 'james@royalspice.com', phone: '+1 (555) 101-0005', status: 'Part-Time', startDate: '2022-05-18', avatar: 'JO', rating: 4 },
  { id: '6', name: 'Layla Hassan', role: 'Waiter', department: 'Front of House', email: 'layla@royalspice.com', phone: '+1 (555) 101-0006', status: 'On Leave', startDate: '2021-11-03', avatar: 'LH', rating: 4 },
];

const emptyForm = { name: '', role: 'Waiter', department: 'Front of House', email: '', phone: '', status: 'Active' as const, startDate: '', rating: 4 };

export default function StaffManager() {
  const [staff, setStaff] = useState<StaffMember[]>(INITIAL_STAFF);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ ...emptyForm });
  const [search, setSearch] = useState('');
  const [filterDept, setFilterDept] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 3000);
  };

  const filtered = staff.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.role.toLowerCase().includes(search.toLowerCase());
    const matchDept = filterDept === 'All' || s.department === filterDept;
    const matchStatus = filterStatus === 'All' || s.status === filterStatus;
    return matchSearch && matchDept && matchStatus;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      setStaff(prev => prev.map(s => s.id === editingId ? {
        ...s,
        ...form,
        avatar: form.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase(),
      } : s));
      showToast('Staff member updated successfully');
    } else {
      const newMember: StaffMember = {
        id: Date.now().toString(),
        ...form,
        avatar: form.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'NA',
        rating: form.rating,
      };
      setStaff(prev => [newMember, ...prev]);
      showToast('Staff member added successfully');
    }
    setForm({ ...emptyForm });
    setShowForm(false);
    setEditingId(null);
  };

  const handleEdit = (member: StaffMember) => {
    setForm({
      name: member.name, role: member.role, department: member.department,
      email: member.email, phone: member.phone, status: member.status,
      startDate: member.startDate, rating: member.rating,
    });
    setEditingId(member.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id: string) => {
    setStaff(prev => prev.filter(s => s.id !== id));
    showToast('Staff member removed');
    setConfirmDelete(null);
  };

  const stats = [
    { label: 'Total Staff', value: staff.length, icon: <Users className="w-5 h-5" />, color: 'from-orange-600/20 to-red-600/10', border: 'border-orange-500/20', text: 'text-orange-400' },
    { label: 'Active', value: staff.filter(s => s.status === 'Active').length, icon: <UserCheck className="w-5 h-5" />, color: 'from-green-600/20 to-teal-600/10', border: 'border-green-500/20', text: 'text-green-400' },
    { label: 'On Leave', value: staff.filter(s => s.status === 'On Leave').length, icon: <Clock className="w-5 h-5" />, color: 'from-yellow-600/20 to-orange-600/10', border: 'border-yellow-500/20', text: 'text-yellow-400' },
    { label: 'Part-Time', value: staff.filter(s => s.status === 'Part-Time').length, icon: <Star className="w-5 h-5" />, color: 'from-blue-600/20 to-purple-600/10', border: 'border-blue-500/20', text: 'text-blue-400' },
  ];

  return (
    <div className="space-y-8 relative pb-10">
      {/* Toast */}
      {message && (
        <div className={`fixed top-6 right-6 z-50 px-6 py-3 rounded-xl shadow-2xl text-white text-sm font-semibold flex items-center gap-2 ${message.type === 'success' ? 'bg-green-700' : 'bg-red-700'}`}>
          {message.type === 'success' ? '✓' : '✗'} {message.text}
        </div>
      )}

      {/* Confirm Delete Modal */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-[#111] border border-white/10 rounded-2xl p-8 max-w-sm w-full mx-4 shadow-2xl">
            <h3 className="text-white font-bold text-lg mb-2">Remove Staff Member?</h3>
            <p className="text-gray-500 text-sm mb-6">This action cannot be undone. The staff member will be removed from all records.</p>
            <div className="flex gap-3">
              <button onClick={() => handleDelete(confirmDelete)} className="flex-1 bg-red-600 hover:bg-red-500 text-white font-bold py-2.5 rounded-xl text-sm transition">Remove</button>
              <button onClick={() => setConfirmDelete(null)} className="flex-1 bg-white/5 hover:bg-white/10 text-gray-300 font-bold py-2.5 rounded-xl text-sm transition border border-white/10">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Staff Management</h2>
          <p className="text-gray-500 text-sm mt-1">Manage your restaurant team members, roles, and availability.</p>
        </div>
        <button
          onClick={() => { setShowForm(!showForm); setEditingId(null); setForm({ ...emptyForm }); }}
          className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-orange-500 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-red-900/30 hover:from-red-500 hover:to-orange-400 transition shrink-0"
        >
          {showForm ? <><X className="w-4 h-4" /> Cancel</> : <><Plus className="w-4 h-4" /> Add Staff</>}
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon, color, border, text }) => (
          <div key={label} className={`bg-gradient-to-br ${color} border ${border} rounded-2xl p-5 flex items-center gap-4`}>
            <div className={`p-2.5 rounded-xl bg-white/5 ${text}`}>{icon}</div>
            <div>
              <p className={`text-2xl font-black ${text}`}>{value}</p>
              <p className="text-gray-500 text-xs font-medium mt-0.5">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <div className="bg-[#0F0F0F] border border-white/8 rounded-2xl p-6 shadow-2xl">
          <h3 className="text-white font-bold text-base mb-5">{editingId ? 'Edit Staff Member' : 'New Staff Member'}</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs text-gray-500 mb-1.5">Full Name *</label>
              <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. John Smith"
                className="w-full bg-white/5 border border-white/8 text-white rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-500/60 transition placeholder-gray-700" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5">Role *</label>
              <div className="relative">
                <select required value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}
                  className="w-full bg-white/5 border border-white/8 text-white rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-500/60 transition appearance-none cursor-pointer">
                  {ROLES.map(r => <option key={r} className="bg-[#1a1a1a]">{r}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5">Department *</label>
              <div className="relative">
                <select required value={form.department} onChange={e => setForm({ ...form, department: e.target.value })}
                  className="w-full bg-white/5 border border-white/8 text-white rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-500/60 transition appearance-none cursor-pointer">
                  {DEPARTMENTS.map(d => <option key={d} className="bg-[#1a1a1a]">{d}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5">Email *</label>
              <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="staff@royalspice.com"
                className="w-full bg-white/5 border border-white/8 text-white rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-500/60 transition placeholder-gray-700" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5">Phone</label>
              <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+1 (555) 000-0000"
                className="w-full bg-white/5 border border-white/8 text-white rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-500/60 transition placeholder-gray-700" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5">Start Date</label>
              <input type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })}
                className="w-full bg-white/5 border border-white/8 text-white rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-500/60 transition" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5">Status</label>
              <div className="relative">
                <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value as any })}
                  className="w-full bg-white/5 border border-white/8 text-white rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-500/60 transition appearance-none cursor-pointer">
                  {STATUSES.map(s => <option key={s} className="bg-[#1a1a1a]">{s}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5">Performance Rating (1–5)</label>
              <input type="number" min="1" max="5" value={form.rating} onChange={e => setForm({ ...form, rating: Number(e.target.value) })}
                className="w-full bg-white/5 border border-white/8 text-white rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-500/60 transition" />
            </div>
            <div className="md:col-span-2 lg:col-span-3 flex gap-3 pt-2">
              <button type="submit" className="bg-orange-500 hover:bg-orange-400 text-white font-bold rounded-xl px-8 py-2.5 text-sm transition shadow-lg shadow-orange-900/20">
                {editingId ? 'Update Member' : 'Add Member'}
              </button>
              <button type="button" onClick={() => { setShowForm(false); setEditingId(null); }} className="bg-white/5 hover:bg-white/10 text-gray-300 border border-white/8 font-semibold rounded-xl px-6 py-2.5 text-sm transition">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search staff by name or role..."
            className="w-full bg-white/5 border border-white/8 text-white rounded-xl pl-11 pr-4 py-2.5 text-sm outline-none focus:border-orange-500/60 transition placeholder-gray-700"
          />
        </div>
        <div className="relative">
          <select value={filterDept} onChange={e => setFilterDept(e.target.value)}
            className="bg-white/5 border border-white/8 text-gray-300 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-500/60 transition appearance-none pr-8 cursor-pointer">
            <option className="bg-[#1a1a1a]" value="All">All Departments</option>
            {DEPARTMENTS.map(d => <option key={d} className="bg-[#1a1a1a]">{d}</option>)}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
        </div>
        <div className="relative">
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
            className="bg-white/5 border border-white/8 text-gray-300 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-500/60 transition appearance-none pr-8 cursor-pointer">
            <option className="bg-[#1a1a1a]" value="All">All Statuses</option>
            {STATUSES.map(s => <option key={s} className="bg-[#1a1a1a]">{s}</option>)}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
        </div>
      </div>

      {/* Staff Grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 bg-white/[0.02] rounded-3xl border border-dashed border-white/10 text-center px-6">
          <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
            <Users className="w-10 h-10 text-gray-700" />
          </div>
          <h3 className="text-white font-bold text-xl mb-2">No staff found</h3>
          <p className="text-gray-500 text-sm max-w-xs mx-auto">
            {search || filterDept !== 'All' || filterStatus !== 'All'
              ? 'Try adjusting your search or filters.'
              : 'Add your first team member to get started.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((member, idx) => (
            <div key={member.id} className="group bg-[#0F0F0F] border border-white/5 rounded-2xl p-6 hover:border-orange-500/20 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-orange-900/10 flex flex-col gap-4">
              {/* Top */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${AVATAR_COLORS[idx % AVATAR_COLORS.length]} flex items-center justify-center shrink-0 shadow-lg`}>
                    <span className="text-white font-black text-sm">{member.avatar}</span>
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-base group-hover:text-orange-400 transition-colors">{member.name}</h3>
                    <p className="text-gray-500 text-xs">{member.role}</p>
                  </div>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${STATUS_COLORS[member.status]}`}>
                  {member.status}
                </span>
              </div>

              {/* Details */}
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Department</span>
                  <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${DEPT_COLORS[member.department] || 'bg-white/5 text-gray-400 border-white/10'}`}>
                    {member.department}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Email</span>
                  <span className="text-gray-400 truncate max-w-[140px]">{member.email}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Phone</span>
                  <span className="text-gray-400">{member.phone || '—'}</span>
                </div>
                {member.startDate && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Start Date</span>
                    <span className="text-gray-400">{new Date(member.startDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                  </div>
                )}
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 pt-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className={`w-3.5 h-3.5 ${i < member.rating ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-gray-700 fill-gray-700'}`} viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="text-gray-600 text-[10px] ml-1">Performance</span>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2 border-t border-white/5">
                <button onClick={() => handleEdit(member)}
                  className="flex-1 flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white border border-white/8 rounded-xl py-2.5 text-xs font-bold transition-all duration-300 active:scale-95">
                  <Pencil className="w-3.5 h-3.5" /> Edit
                </button>
                <button onClick={() => setConfirmDelete(member.id)}
                  className="flex items-center justify-center gap-2 bg-red-500/5 hover:bg-red-500/15 text-red-500 border border-red-500/10 rounded-xl px-4 py-2.5 text-xs font-bold transition-all duration-300 active:scale-95">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
