import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { coupons as initialCoupons } from '../../data/products';
import toast from 'react-hot-toast';

export default function AdminCoupons() {
  const [couponList, setCouponList] = useState(initialCoupons);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ code: '', discountType: 'percentage', discountValue: '', minOrderValue: '', maxDiscount: '' });

  const handleAdd = () => {
    if (!form.code || !form.discountValue) { toast.error('Code and value required'); return; }
    setCouponList([...couponList, {
      code: form.code.toUpperCase(),
      discountType: form.discountType as 'percentage' | 'fixed',
      discountValue: Number(form.discountValue),
      minOrderValue: Number(form.minOrderValue) || 0,
      maxDiscount: form.maxDiscount ? Number(form.maxDiscount) : undefined,
      isActive: true,
      expiryDate: new Date('2027-12-31'),
    }]);
    setAdding(false);
    setForm({ code: '', discountType: 'percentage', discountValue: '', minOrderValue: '', maxDiscount: '' });
    toast.success('Coupon added');
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-xl font-bold text-brand-brown">Coupons ({couponList.length})</h2>
        <button onClick={() => setAdding(true)} className="flex items-center gap-2 btn-primary py-2 px-4 text-sm"><Plus size={14} /> Add Coupon</button>
      </div>
      {adding && (
        <div className="admin-card animate-slide-down">
          <h3 className="font-semibold text-brand-brown mb-4">New Coupon</h3>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs font-semibold text-brand-brown mb-1">Coupon Code *</label>
              <input className="input-field text-sm uppercase" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })} placeholder="e.g. SUMMER20" /></div>
            <div><label className="block text-xs font-semibold text-brand-brown mb-1">Type</label>
              <select className="select-field text-sm" value={form.discountType} onChange={(e) => setForm({ ...form, discountType: e.target.value })}>
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed (₹)</option>
              </select></div>
            <div><label className="block text-xs font-semibold text-brand-brown mb-1">Discount Value *</label>
              <input type="number" className="input-field text-sm" value={form.discountValue} onChange={(e) => setForm({ ...form, discountValue: e.target.value })} /></div>
            <div><label className="block text-xs font-semibold text-brand-brown mb-1">Min. Order (₹)</label>
              <input type="number" className="input-field text-sm" value={form.minOrderValue} onChange={(e) => setForm({ ...form, minOrderValue: e.target.value })} /></div>
            <div><label className="block text-xs font-semibold text-brand-brown mb-1">Max. Discount (₹)</label>
              <input type="number" className="input-field text-sm" value={form.maxDiscount} onChange={(e) => setForm({ ...form, maxDiscount: e.target.value })} /></div>
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={handleAdd} className="btn-primary py-2 px-6 text-sm">Add Coupon</button>
            <button onClick={() => setAdding(false)} className="btn-outline py-2 px-6 text-sm">Cancel</button>
          </div>
        </div>
      )}
      <div className="admin-card overflow-x-auto">
        <table className="admin-table w-full">
          <thead><tr><th>Code</th><th>Type</th><th>Value</th><th>Min. Order</th><th>Max. Discount</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {couponList.map((c, i) => (
              <tr key={i}>
                <td className="font-mono font-bold text-brand-gold">{c.code}</td>
                <td className="capitalize text-xs">{c.discountType}</td>
                <td className="font-semibold">{c.discountType === 'percentage' ? `${c.discountValue}%` : `₹${c.discountValue}`}</td>
                <td>₹{c.minOrderValue}</td>
                <td>{c.maxDiscount ? `₹${c.maxDiscount}` : '—'}</td>
                <td><span className={`text-xs px-2 py-0.5 rounded-full ${c.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{c.isActive ? 'Active' : 'Inactive'}</span></td>
                <td><button onClick={() => { setCouponList(couponList.filter((_, j) => j !== i)); toast.success('Coupon deleted'); }} className="text-red-400 hover:text-red-600"><Trash2 size={14} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
