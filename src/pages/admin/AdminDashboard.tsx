import { Link } from 'react-router-dom';
import { BarChart2, Package, ShoppingCart, Users, TrendingUp, Eye } from 'lucide-react';
import { products } from '../../data/products';
import { useAuthStore } from '../../store/authStore';
import { formatPrice } from '../../utils/helpers';

export default function AdminDashboard() {
  const { orders } = useAuthStore();
  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const totalCustomers = new Set(orders.map((o) => o.userId)).size;

  const stats = [
    { label: 'Total Products', value: products.length, Icon: Package, color: 'bg-brand-brown', change: '+0 today' },
    { label: 'Total Orders', value: orders.length, Icon: ShoppingCart, color: 'bg-brand-gold', change: `${orders.filter(o => o.status === 'confirmed').length} confirmed` },
    { label: 'Total Revenue', value: formatPrice(totalRevenue), Icon: TrendingUp, color: 'bg-green-600', change: 'From all orders' },
    { label: 'Customers', value: totalCustomers, Icon: Users, color: 'bg-purple-600', change: 'Unique buyers' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-serif font-bold text-brand-brown">Dashboard Overview</h2>
        <p className="text-brand-taupe text-sm">Welcome back! Here's what's happening with Urban Dhaagaa.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, Icon, color, change }) => (
          <div key={label} className="admin-card flex items-center gap-4">
            <div className={`${color} text-white p-3 flex-shrink-0`}>
              <Icon size={22} />
            </div>
            <div>
              <p className="text-xs text-brand-taupe uppercase tracking-wider">{label}</p>
              <p className="text-xl font-bold text-brand-brown">{value}</p>
              <p className="text-xs text-brand-taupe">{change}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent products */}
      <div className="admin-card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-brand-brown">Recent Products</h3>
          <Link to="/admin/products" className="text-sm text-brand-gold hover:underline flex items-center gap-1">
            View All <Eye size={14} />
          </Link>
        </div>
        <table className="admin-table w-full">
          <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th></tr></thead>
          <tbody>
            {products.slice(0, 6).map((p) => (
              <tr key={p.id}>
                <td className="flex items-center gap-2">
                  <img src={p.images[0]} alt={p.name} className="w-10 h-12 object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=100&q=70'; }} />
                  <span className="font-medium text-brand-brown">{p.name}</span>
                </td>
                <td className="text-brand-taupe">{p.category}</td>
                <td className="font-semibold">{formatPrice(p.sellingPrice)}</td>
                <td className={p.stockQuantity <= 5 ? 'text-orange-500 font-semibold' : 'text-green-600'}>{p.stockQuantity}</td>
                <td><span className={`text-xs px-2 py-0.5 rounded-full ${p.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>{p.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Recent orders */}
      <div className="admin-card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-brand-brown">Recent Orders</h3>
          <Link to="/admin/orders" className="text-sm text-brand-gold hover:underline">View All</Link>
        </div>
        {orders.length === 0 ? (
          <p className="text-brand-taupe text-sm text-center py-6">No orders yet. Orders will appear here when customers place them.</p>
        ) : (
          <table className="admin-table w-full">
            <thead><tr><th>Order ID</th><th>Date</th><th>Total</th><th>Status</th></tr></thead>
            <tbody>
              {orders.slice(0, 5).map((o) => (
                <tr key={o.id}>
                  <td className="font-mono text-sm">{o.id}</td>
                  <td>{new Date(o.createdAt).toLocaleDateString('en-IN')}</td>
                  <td className="font-semibold">{formatPrice(o.total)}</td>
                  <td><span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full capitalize">{o.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
