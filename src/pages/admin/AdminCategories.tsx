import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { categories } from '../../data/products';
import toast from 'react-hot-toast';

export default function AdminCategories() {
  const [catList, setCatList] = useState(categories);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ name: '', slug: '', description: '' });

  const handleAdd = () => {
    if (!form.name) { toast.error('Name required'); return; }
    setCatList([...catList, { id: `C${Date.now()}`, name: form.name, slug: form.slug || form.name.toLowerCase().replace(/ /g, '-'), image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=70', description: form.description }]);
    setAdding(false);
    setForm({ name: '', slug: '', description: '' });
    toast.success('Category added');
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-xl font-bold text-brand-brown">Categories</h2>
        <button onClick={() => setAdding(true)} className="flex items-center gap-2 btn-primary py-2 px-4 text-sm"><Plus size={14} /> Add Category</button>
      </div>
      {adding && (
        <div className="admin-card animate-slide-down">
          <h3 className="font-semibold text-brand-brown mb-4">New Category</h3>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs font-semibold text-brand-brown mb-1">Name *</label><input className="input-field text-sm" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div><label className="block text-xs font-semibold text-brand-brown mb-1">Slug</label><input className="input-field text-sm" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="auto-generated" /></div>
            <div className="col-span-2"><label className="block text-xs font-semibold text-brand-brown mb-1">Description</label><input className="input-field text-sm" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={handleAdd} className="btn-primary py-2 px-6 text-sm">Add</button>
            <button onClick={() => setAdding(false)} className="btn-outline py-2 px-6 text-sm">Cancel</button>
          </div>
        </div>
      )}
      <div className="admin-card overflow-x-auto">
        <table className="admin-table w-full">
          <thead><tr><th>Category</th><th>Slug</th><th>Description</th><th>Actions</th></tr></thead>
          <tbody>
            {catList.map((c) => (
              <tr key={c.id}>
                <td className="flex items-center gap-2">
                  <img src={c.image} alt={c.name} className="w-10 h-12 object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=100&q=70'; }} />
                  <span className="font-semibold">{c.name}</span>
                </td>
                <td className="text-brand-taupe text-xs font-mono">{c.slug}</td>
                <td className="text-brand-taupe text-xs">{c.description}</td>
                <td><button onClick={() => { setCatList(catList.filter(x => x.id !== c.id)); toast.success('Category deleted'); }} className="text-red-400 hover:text-red-600"><Trash2 size={14} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
