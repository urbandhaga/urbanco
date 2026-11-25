import { useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

export default function ProfilePage() {
  const { isAuthenticated, user, updateProfile } = useAuthStore();
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '' });
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="bg-brand-ivory min-h-screen py-10 px-4">
      <div className="max-w-lg mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Link to="/account" className="text-brand-taupe hover:text-brand-brown">← Back</Link>
          <h1 className="font-serif text-2xl font-bold text-brand-brown">My Profile</h1>
        </div>
        <div className="bg-white border border-brand-beige p-6">
          <form onSubmit={handleSave} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-brand-brown mb-1">Full Name</label>
              <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-brown mb-1">Email Address</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-brown mb-1">Phone Number</label>
              <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 XXXXX XXXXX" className="input-field" />
            </div>
            <button type="submit" className={`w-full py-3 ${saved ? 'bg-green-600 text-white' : 'btn-primary'}`}>
              {saved ? '✓ Saved Successfully' : 'Save Changes'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
