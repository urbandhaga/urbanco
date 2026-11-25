import { Navigate, Link } from 'react-router-dom';
import { Package, ChevronRight } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { formatPrice } from '../../utils/helpers';

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-blue-100 text-blue-700',
  processing: 'bg-purple-100 text-purple-700',
  shipped: 'bg-orange-100 text-orange-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

export default function OrdersPage() {
  const { isAuthenticated, orders } = useAuthStore();
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return (
    <div className="bg-brand-ivory min-h-screen py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Link to="/account" className="text-brand-taupe hover:text-brand-brown">← Back</Link>
          <h1 className="font-serif text-2xl font-bold text-brand-brown">My Orders</h1>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-16 bg-white border border-brand-beige">
            <Package size={48} className="text-brand-beige mx-auto mb-4" />
            <h3 className="font-serif text-xl text-brand-brown mb-2">No orders yet</h3>
            <p className="text-brand-taupe mb-6">Start shopping to see your orders here</p>
            <Link to="/" className="btn-primary">Start Shopping</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-white border border-brand-beige p-5">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="font-semibold text-brand-brown">Order #{order.id}</p>
                    <p className="text-xs text-brand-taupe">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  </div>
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full capitalize ${statusColors[order.status] || 'bg-gray-100 text-gray-700'}`}>
                    {order.status}
                  </span>
                </div>
                <div className="flex gap-2 mb-4">
                  {order.items.slice(0, 3).map((item, i) => (
                    <img key={i} src={item.product.images[0]} alt={item.product.name}
                      className="w-14 h-16 object-cover"
                      onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=100&q=70'; }} />
                  ))}
                  {order.items.length > 3 && (
                    <div className="w-14 h-16 bg-brand-cream flex items-center justify-center text-xs text-brand-taupe font-semibold">
                      +{order.items.length - 3}
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-bold text-brand-brown">{formatPrice(order.total)}</span>
                    <span className="text-xs text-brand-taupe ml-2">· {order.items.reduce((s, i) => s + i.quantity, 0)} items</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
