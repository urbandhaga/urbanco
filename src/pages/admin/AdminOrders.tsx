import { useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { formatPrice } from '../../utils/helpers';
import { Order } from '../../types';
import toast from 'react-hot-toast';

const statusOptions = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];
const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-blue-100 text-blue-700',
  processing: 'bg-purple-100 text-purple-700',
  shipped: 'bg-orange-100 text-orange-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

export default function AdminOrders() {
  const { orders, addOrder } = useAuthStore();
  const [orderList, setOrderList] = useState<Order[]>(orders);

  const updateStatus = (id: string, status: Order['status']) => {
    setOrderList((prev) => prev.map((o) => o.id === id ? { ...o, status } : o));
    toast.success(`Order ${id} status updated to ${status}`);
  };

  return (
    <div className="space-y-5">
      <h2 className="font-serif text-xl font-bold text-brand-brown">Orders ({orderList.length})</h2>
      <div className="admin-card overflow-x-auto">
        {orderList.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-brand-taupe">No orders yet. Orders from customers will appear here.</p>
          </div>
        ) : (
          <table className="admin-table w-full min-w-[700px]">
            <thead>
              <tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Payment</th><th>Date</th><th>Status</th></tr>
            </thead>
            <tbody>
              {orderList.map((o) => (
                <tr key={o.id}>
                  <td className="font-mono text-xs font-semibold">{o.id}</td>
                  <td className="text-xs">
                    <p className="font-semibold">{o.address.fullName}</p>
                    <p className="text-brand-taupe">{o.address.city}</p>
                  </td>
                  <td className="text-xs">{o.items.reduce((s, i) => s + i.quantity, 0)} items</td>
                  <td className="font-semibold text-sm">{formatPrice(o.total)}</td>
                  <td className="text-xs capitalize">{o.paymentMethod === 'cod' ? 'COD' : o.paymentMethod}</td>
                  <td className="text-xs text-brand-taupe">{new Date(o.createdAt).toLocaleDateString('en-IN')}</td>
                  <td>
                    <select
                      value={o.status}
                      onChange={(e) => updateStatus(o.id, e.target.value as Order['status'])}
                      className={`text-xs px-2 py-1 border border-transparent rounded-full font-semibold cursor-pointer ${statusColors[o.status]}`}
                    >
                      {statusOptions.map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
