import { useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { Plus, Trash2, MapPin } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { indianStates } from '../../utils/helpers';
import { Address } from '../../types';

export default function AddressesPage() {
  const { isAuthenticated, addresses, addAddress, deleteAddress } = useAuthStore();
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({
    fullName: '', phone: '', houseNumber: '', street: '', city: '', state: '', pinCode: '', isDefault: false,
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addAddress(form);
    setAdding(false);
    setForm({ fullName: '', phone: '', houseNumber: '', street: '', city: '', state: '', pinCode: '', isDefault: false });
  };

  return (
    <div className="bg-brand-ivory min-h-screen py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Link to="/account" className="text-brand-taupe hover:text-brand-brown">← Back</Link>
            <h1 className="font-serif text-2xl font-bold text-brand-brown">Saved Addresses</h1>
          </div>
          <button onClick={() => setAdding(true)} className="flex items-center gap-2 btn-outline text-sm py-2 px-4">
            <Plus size={14} /> Add New
          </button>
        </div>

        {adding && (
          <div className="bg-white border border-brand-gold p-6 mb-6 animate-slide-down">
            <h3 className="font-semibold text-brand-brown mb-4">New Address</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-xs font-semibold text-brand-brown mb-1">Full Name *</label>
                  <input className="input-field text-sm" required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} /></div>
                <div><label className="block text-xs font-semibold text-brand-brown mb-1">Phone *</label>
                  <input className="input-field text-sm" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
              </div>
              <div><label className="block text-xs font-semibold text-brand-brown mb-1">House / Flat *</label>
                <input className="input-field text-sm" required value={form.houseNumber} onChange={(e) => setForm({ ...form, houseNumber: e.target.value })} /></div>
              <div><label className="block text-xs font-semibold text-brand-brown mb-1">Street / Area *</label>
                <input className="input-field text-sm" required value={form.street} onChange={(e) => setForm({ ...form, street: e.target.value })} /></div>
              <div className="grid grid-cols-3 gap-3">
                <div><label className="block text-xs font-semibold text-brand-brown mb-1">City *</label>
                  <input className="input-field text-sm" required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></div>
                <div><label className="block text-xs font-semibold text-brand-brown mb-1">PIN *</label>
                  <input className="input-field text-sm" required maxLength={6} value={form.pinCode} onChange={(e) => setForm({ ...form, pinCode: e.target.value.replace(/\D/g, '') })} /></div>
                <div><label className="block text-xs font-semibold text-brand-brown mb-1">State *</label>
                  <select className="select-field text-sm" required value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })}>
                    <option value="">State</option>
                    {indianStates.map((s) => <option key={s}>{s}</option>)}
                  </select></div>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="default" checked={form.isDefault} onChange={(e) => setForm({ ...form, isDefault: e.target.checked })} className="filter-checkbox" />
                <label htmlFor="default" className="text-sm text-brand-brown cursor-pointer">Set as default address</label>
              </div>
              <div className="flex gap-3">
                <button type="submit" className="btn-primary py-2 px-6 text-sm">Save Address</button>
                <button type="button" onClick={() => setAdding(false)} className="btn-outline py-2 px-6 text-sm">Cancel</button>
              </div>
            </form>
          </div>
        )}

        {addresses.length === 0 ? (
          <div className="text-center py-16 bg-white border border-brand-beige">
            <MapPin size={48} className="text-brand-beige mx-auto mb-4" />
            <p className="text-brand-brown font-semibold mb-2">No saved addresses</p>
            <p className="text-brand-taupe text-sm">Add an address for faster checkout</p>
          </div>
        ) : (
          <div className="space-y-3">
            {addresses.map((addr) => (
              <div key={addr.id} className={`bg-white border p-4 ${addr.isDefault ? 'border-brand-gold' : 'border-brand-beige'}`}>
                <div className="flex justify-between">
                  <div className="text-sm text-brand-brown">
                    {addr.isDefault && <span className="bg-brand-gold text-white text-xs px-2 py-0.5 mr-2">Default</span>}
                    <span className="font-semibold">{addr.fullName}</span> · {addr.phone}
                    <p className="text-brand-taupe mt-1">{addr.houseNumber}, {addr.street}, {addr.city} - {addr.pinCode}, {addr.state}</p>
                  </div>
                  <button onClick={() => deleteAddress(addr.id)} className="text-brand-taupe hover:text-red-500 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
