import React, { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface MenuItem {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
}

const CATEGORIES = ['Starters', 'Main Course', 'Desserts', 'Drinks'];

export default function MenuManager() {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
  const { token } = useAuth();
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', description: '', price: '', category: 'Main Course', image: '' });
  const [message, setMessage] = useState<{ text: string, type: 'success' | 'error' } | null>(null);

  const showMessage = (text: string, type: 'success' | 'error' = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 3000);
  };

  const fetchMenu = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/menu`);
      const data = await res.json();
      setItems(data);
      setLoaded(true);
    } catch {
      showMessage('Failed to fetch menu items', 'error');
    }
    setLoading(false);
  };

  React.useEffect(() => { fetchMenu(); }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = `${API_BASE_URL}/api/menu`;
      const res = await fetch(editingId ? `${url}/${editingId}` : url, {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ ...form, price: parseFloat(form.price) }),
      });
      
      if (res.ok) {
        showMessage(editingId ? 'Item updated successfully' : 'Item added successfully');
        setForm({ name: '', description: '', price: '', category: 'Main Course', image: '' });
        setShowForm(false);
        setEditingId(null);
        fetchMenu();
      } else {
        showMessage('Operation failed', 'error');
      }
    } catch {
      showMessage('Connection error', 'error');
    }
  };

  const handleEdit = (item: MenuItem) => {
    setForm({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      category: item.category,
      image: item.image
    });
    setEditingId(item._id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this item?')) return;
    try {
      const res = await fetch(`${API_BASE_URL}/api/menu/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        showMessage('Item deleted');
        fetchMenu();
      } else {
        showMessage('Delete failed', 'error');
      }
    } catch {
      showMessage('Connection error', 'error');
    }
  };

  return (
    <div className="space-y-6 relative">
      {/* Toast Notification */}
      {message && (
        <div className={`fixed top-6 right-6 z-50 px-6 py-3 rounded-xl shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300 ${message.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}>
          {message.text}
        </div>
      )}

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Menu Manager</h2>
          <p className="text-gray-500 text-sm mt-1">Add, edit, or remove items from your restaurant menu.</p>
        </div>
        <button
          onClick={() => {
            if (showForm) {
              setShowForm(false);
              setEditingId(null);
              setForm({ name: '', description: '', price: '', category: 'Main Course', image: '' });
            } else {
              setShowForm(true);
            }
          }}
          className="bg-gradient-to-r from-red-600 to-orange-500 text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-lg shadow-red-900/30 hover:from-red-500 hover:to-orange-400 transition"
        >
          {showForm ? 'Cancel' : '+ Add Item'}
        </button>
      </div>

      {/* Add/Edit Item Form */}
      {showForm && (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-2xl">
          <h3 className="text-white font-semibold mb-5">{editingId ? 'Edit Menu Item' : 'New Menu Item'}</h3>
          <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-400 mb-1.5">Item Name</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Butter Chicken" className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-2.5 text-sm outline-none focus:border-orange-500 transition" />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1.5">Price ($)</label>
              <input required type="number" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="e.g. 18.99" className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-2.5 text-sm outline-none focus:border-orange-500 transition" />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1.5">Category</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-2.5 text-sm outline-none focus:border-orange-500 transition">
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1.5">Image URL</label>
              <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://..." className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-2.5 text-sm outline-none focus:border-orange-500 transition" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs text-gray-400 mb-1.5">Description</label>
              <textarea required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Brief description of the dish..." className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-2.5 text-sm outline-none focus:border-orange-500 transition resize-none" rows={3} />
            </div>
            <div className="md:col-span-2 flex gap-3">
              <button type="submit" className="bg-orange-500 hover:bg-orange-400 text-white font-semibold rounded-lg px-6 py-2.5 text-sm transition">
                {editingId ? 'Update Item' : 'Save Item'}
              </button>
              <button type="button" onClick={() => { setShowForm(false); setEditingId(null); }} className="bg-gray-800 hover:bg-gray-700 text-gray-300 font-semibold rounded-lg px-6 py-2.5 text-sm transition">Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* Menu Items Grid */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-12 h-12 border-4 border-orange-500/10 border-t-orange-500 rounded-full animate-spin"></div>
          <p className="text-gray-500 text-sm font-medium animate-pulse">Refreshing Menu...</p>
        </div>
      )}
      
      {loaded && items.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 bg-white/5 rounded-3xl border border-dashed border-white/10 text-center px-6">
          <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
            <UtensilsCrossed className="w-10 h-10 text-gray-700" />
          </div>
          <h3 className="text-white font-bold text-xl mb-2">No menu items found</h3>
          <p className="text-gray-500 text-sm max-w-xs mx-auto">Start building your restaurant's digital presence by adding your first signature dish.</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
        {items.map((item) => (
          <div key={item._id} className="group bg-[#111] border border-white/5 rounded-[2rem] overflow-hidden hover:border-orange-500/30 transition-all duration-500 flex flex-col shadow-2xl hover:shadow-orange-900/10 hover:-translate-y-1">
            {/* Image Container */}
            <div className="relative h-56 overflow-hidden">
              {item.image ? (
                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <UtensilsCrossed className="w-12 h-12 text-gray-700" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent opacity-60" />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-black/40 backdrop-blur-md border border-white/10 rounded-full text-[10px] font-bold text-orange-400 uppercase tracking-widest">
                  {item.category}
                </span>
              </div>
            </div>

            {/* Content Container */}
            <div className="p-6 lg:p-8 flex-1 flex flex-col">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-white font-bold text-lg lg:text-xl tracking-tight group-hover:text-orange-400 transition-colors">{item.name}</h3>
                <div className="bg-orange-500/10 border border-orange-500/20 px-3 py-1 rounded-lg">
                  <span className="text-orange-500 font-black text-sm">${item.price.toFixed(2)}</span>
                </div>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 mb-6 flex-1">
                {item.description}
              </p>
              
              <div className="flex gap-3 pt-4 border-t border-white/5">
                <button 
                  onClick={() => handleEdit(item)} 
                  className="flex-1 bg-white/5 hover:bg-white/10 text-white border border-white/5 rounded-xl py-3 text-xs font-bold uppercase tracking-widest transition-all duration-300 active:scale-95"
                >
                  Edit Item
                </button>
                <button 
                  onClick={() => handleDelete(item._id)} 
                  className="bg-red-500/5 hover:bg-red-500/10 text-red-500 border border-red-500/10 rounded-xl px-5 py-3 text-xs font-bold transition-all duration-300 active:scale-95"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );


}
