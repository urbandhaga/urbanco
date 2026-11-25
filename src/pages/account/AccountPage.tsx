import { Link, Navigate } from 'react-router-dom';
import { User, Package, MapPin, Heart, LogOut, ChevronRight } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

export default function AccountPage() {
  const { isAuthenticated, user, logout } = useAuthStore();
  if (!isAuthenticated) return <Navigate to="/login?redirect=/account" replace />;

  const menuItems = [
    { Icon: Package, label: 'My Orders', desc: 'Track and view your orders', href: '/account/orders' },
    { Icon: User, label: 'My Profile', desc: 'Manage your personal information', href: '/account/profile' },
    { Icon: MapPin, label: 'Saved Addresses', desc: 'Add or manage delivery addresses', href: '/account/addresses' },
    { Icon: Heart, label: 'My Wishlist', desc: 'Your saved products', href: '/wishlist' },
  ];

  return (
    <div className="bg-brand-ivory min-h-screen py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-brand-brown text-brand-cream p-6 mb-6 flex items-center gap-4">
          <div className="w-16 h-16 bg-brand-gold rounded-full flex items-center justify-center text-2xl font-bold font-serif">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold">{user?.name}</h2>
            <p className="text-brand-beige text-sm">{user?.email}</p>
            {user?.role === 'admin' && (
              <Link to="/admin" className="text-brand-gold text-xs underline mt-1 inline-block">Go to Admin Dashboard →</Link>
            )}
          </div>
        </div>

        <div className="space-y-3">
          {menuItems.map(({ Icon, label, desc, href }) => (
            <Link key={href} to={href} className="bg-white border border-brand-beige p-4 flex items-center gap-4 hover:border-brand-gold transition-colors group">
              <div className="w-10 h-10 bg-brand-cream border border-brand-beige flex items-center justify-center group-hover:bg-brand-gold group-hover:border-brand-gold transition-colors">
                <Icon size={18} className="text-brand-brown group-hover:text-white transition-colors" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-brand-brown text-sm">{label}</p>
                <p className="text-brand-taupe text-xs">{desc}</p>
              </div>
              <ChevronRight size={16} className="text-brand-taupe" />
            </Link>
          ))}
          <button
            onClick={logout}
            className="w-full bg-white border border-brand-beige p-4 flex items-center gap-4 hover:border-red-300 transition-colors group text-left"
          >
            <div className="w-10 h-10 bg-brand-cream border border-brand-beige flex items-center justify-center group-hover:bg-red-50 group-hover:border-red-300 transition-colors">
              <LogOut size={18} className="text-brand-brown group-hover:text-red-500 transition-colors" />
            </div>
            <span className="font-semibold text-brand-brown text-sm group-hover:text-red-500 transition-colors">Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
}
