import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard, Package, ShoppingCart, Tag, Ticket, ChevronLeft, LogOut, Menu, X
} from 'lucide-react';
import { useState } from 'react';
import { useAuthStore } from '../../store/authStore';

const navItems = [
  { label: 'Dashboard', href: '/admin', Icon: LayoutDashboard },
  { label: 'Products', href: '/admin/products', Icon: Package },
  { label: 'Orders', href: '/admin/orders', Icon: ShoppingCart },
  { label: 'Categories', href: '/admin/categories', Icon: Tag },
  { label: 'Coupons', href: '/admin/coupons', Icon: Ticket },
];

export default function AdminLayout() {
  const { isAuthenticated, user, logout } = useAuthStore();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (!isAuthenticated || user?.role !== 'admin') {
    return <Navigate to="/login?redirect=/admin" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-16'} bg-brand-brown text-brand-cream transition-all duration-300 flex-shrink-0 flex flex-col`}>
        <div className="p-4 border-b border-brand-gold/20 flex items-center justify-between">
          {sidebarOpen && (
            <div>
              <p className="font-serif font-bold text-brand-gold text-lg">Urban Dhaagaa</p>
              <p className="text-xs text-brand-taupe">Admin Panel</p>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-brand-beige hover:text-brand-gold ml-auto"
          >
            {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <nav className="flex-1 py-6 space-y-1 px-2">
          {navItems.map(({ label, href, Icon }) => {
            const isActive = location.pathname === href;
            return (
              <Link
                key={href}
                to={href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded text-sm transition-colors ${
                  isActive
                    ? 'bg-brand-gold text-white'
                    : 'text-brand-beige hover:bg-white/10 hover:text-brand-cream'
                }`}
              >
                <Icon size={18} className="flex-shrink-0" />
                {sidebarOpen && <span>{label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-brand-gold/20 space-y-2">
          <Link
            to="/"
            className="flex items-center gap-2 px-3 py-2 text-sm text-brand-beige hover:text-brand-gold transition-colors"
          >
            <ChevronLeft size={16} />
            {sidebarOpen && <span>View Store</span>}
          </Link>
          <button
            onClick={logout}
            className="flex items-center gap-2 px-3 py-2 text-sm text-brand-beige hover:text-red-400 transition-colors w-full"
          >
            <LogOut size={16} />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h1 className="text-lg font-semibold text-brand-brown">
            {navItems.find(n => n.href === location.pathname)?.label || 'Admin'}
          </h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-brand-taupe">Welcome, {user?.name}</span>
            <div className="w-8 h-8 bg-brand-gold rounded-full flex items-center justify-center text-white text-sm font-bold">
              {user?.name?.[0] || 'A'}
            </div>
          </div>
        </div>
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
