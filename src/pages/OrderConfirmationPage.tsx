import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Package, Truck, Home, ArrowRight } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export default function OrderConfirmationPage() {
  const { orderId } = useParams();
  const { orders } = useAuthStore();
  const order = orders.find((o) => o.id === orderId);

  return (
    <div className="bg-brand-ivory min-h-screen flex items-center justify-center py-12 px-4">
      <div className="max-w-lg w-full text-center">
        {/* Success icon */}
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} className="text-green-600" />
        </div>

        <h1 className="font-serif text-3xl font-bold text-brand-brown mb-3">
          Order Confirmed! 🎉
        </h1>
        <p className="text-brand-taupe mb-2">Thank you for shopping with Urban Dhaagaa.</p>
        <p className="text-brand-taupe mb-6">
          Your order reference is{' '}
          <span className="font-bold text-brand-gold text-lg">{orderId}</span>
        </p>

        {/* Order details */}
        <div className="bg-white border border-brand-beige p-6 text-left mb-6">
          <h3 className="font-semibold text-brand-brown mb-4">What happens next?</h3>
          <div className="space-y-4">
            {[
              { Icon: CheckCircle, text: 'Order confirmed and payment verified', done: true },
              { Icon: Package, text: 'Your items are being packed', done: false },
              { Icon: Truck, text: 'Order shipped and tracking shared via email', done: false },
              { Icon: Home, text: 'Delivered to your doorstep', done: false },
            ].map(({ Icon, text, done }) => (
              <div key={text} className="flex items-center gap-3">
                <Icon size={18} className={done ? 'text-green-500' : 'text-brand-beige'} />
                <span className={`text-sm ${done ? 'text-green-700 font-medium' : 'text-brand-taupe'}`}>{text}</span>
              </div>
            ))}
          </div>
        </div>

        {order && (
          <div className="bg-brand-cream border border-brand-beige p-4 text-left mb-6 text-sm">
            <p className="font-semibold text-brand-brown mb-2">Order Summary</p>
            <div className="flex justify-between text-brand-brown">
              <span>Total Items</span>
              <span>{order.items.reduce((s, i) => s + i.quantity, 0)}</span>
            </div>
            <div className="flex justify-between text-brand-brown">
              <span>Amount Paid</span>
              <span className="font-bold">₹{order.total.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-brand-brown">
              <span>Payment Method</span>
              <span className="capitalize">{order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod}</span>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/account/orders" className="btn-primary flex items-center justify-center gap-2">
            View My Orders <ArrowRight size={16} />
          </Link>
          <Link to="/" className="btn-outline">
            Continue Shopping
          </Link>
        </div>

        <p className="text-xs text-brand-taupe mt-6">
          A confirmation email has been sent to your registered email address.
          <br />This is a demo order — no actual payment was processed.
        </p>
      </div>
    </div>
  );
}
