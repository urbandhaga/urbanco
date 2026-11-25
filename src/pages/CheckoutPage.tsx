import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Check, ChevronRight, CreditCard, Smartphone, Truck, AlertCircle } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { formatPrice, generateOrderId, indianStates } from '../utils/helpers';
import { Order } from '../types';

type Step = 1 | 2 | 3 | 4;

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, subtotal, discount, couponCode, couponDiscount, clearCart } = useCartStore();
  const { isAuthenticated, user, addOrder } = useAuthStore();

  const [step, setStep] = useState<Step>(1);
  const [personalInfo, setPersonalInfo] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
  });
  const [address, setAddress] = useState({
    houseNumber: '',
    street: '',
    city: '',
    state: '',
    pinCode: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [loading, setLoading] = useState(false);

  const cartTotal = items.reduce((sum, i) => sum + i.product.sellingPrice * i.quantity, 0);
  const shipping = cartTotal > 999 ? 0 : 99;
  const finalTotal = cartTotal - couponDiscount + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-brand-ivory flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-serif text-2xl text-brand-brown mb-4">Your bag is empty</h2>
          <Link to="/" className="btn-primary">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  const handlePlaceOrder = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));

    const orderId = generateOrderId();
    const order: Order = {
      id: orderId,
      userId: user?.id || 'guest',
      items: [...items],
      address: {
        id: `addr-${Date.now()}`,
        fullName: personalInfo.fullName,
        phone: personalInfo.phone,
        ...address,
        isDefault: false,
      },
      paymentMethod,
      status: 'confirmed',
      subtotal: subtotal(),
      discount: discount(),
      shipping,
      total: finalTotal,
      couponCode: couponCode || undefined,
      couponDiscount: couponDiscount || undefined,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    addOrder(order);
    clearCart();
    setLoading(false);
    navigate(`/order-confirmation/${orderId}`);
  };

  const steps = [
    { n: 1, label: 'Personal Info' },
    { n: 2, label: 'Delivery' },
    { n: 3, label: 'Payment' },
    { n: 4, label: 'Review' },
  ];

  return (
    <div className="bg-brand-ivory min-h-screen">
      <div className="bg-brand-brown py-4 px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto flex items-center justify-between">
          <Link to="/" className="inline-block bg-brand-ivory px-3 py-1">
            <img src="/urban-dhaaga-logo.png" alt="Urban Dhaagaa" className="h-9 w-auto object-contain"
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
          </Link>
          <div className="flex items-center gap-2 text-xs text-brand-beige">
            {steps.map(({ n, label }) => (
              <div key={n} className="flex items-center gap-2">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step >= n ? 'bg-brand-gold text-white' : 'bg-brand-brown border border-brand-gold/40 text-brand-taupe'}`}>
                  {step > n ? <Check size={12} /> : n}
                </div>
                <span className={`hidden sm:inline ${step >= n ? 'text-brand-cream' : 'text-brand-taupe'}`}>{label}</span>
                {n < 4 && <ChevronRight size={12} className="text-brand-taupe" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form area */}
          <div className="lg:col-span-2">

            {/* Step 1: Personal Info */}
            {step === 1 && (
              <div className="bg-white border border-brand-beige p-6 animate-fade-in">
                <h2 className="font-serif text-xl font-bold text-brand-brown mb-6">Personal Information</h2>
                {!isAuthenticated && (
                  <div className="flex items-start gap-2 bg-brand-cream border border-brand-gold/30 p-3 mb-5 text-sm">
                    <AlertCircle size={16} className="text-brand-gold flex-shrink-0 mt-0.5" />
                    <span className="text-brand-brown">
                      <Link to="/login" className="text-brand-gold font-semibold hover:underline">Login</Link> for a faster checkout experience.
                    </span>
                  </div>
                )}
                <div className="space-y-4">
                  <FormField
                    label="Full Name *"
                    value={personalInfo.fullName}
                    onChange={(v) => setPersonalInfo({ ...personalInfo, fullName: v })}
                    placeholder="Enter your full name"
                  />
                  <FormField
                    label="Email Address *"
                    value={personalInfo.email}
                    onChange={(v) => setPersonalInfo({ ...personalInfo, email: v })}
                    placeholder="Enter your email"
                    type="email"
                  />
                  <FormField
                    label="Mobile Number *"
                    value={personalInfo.phone}
                    onChange={(v) => setPersonalInfo({ ...personalInfo, phone: v.replace(/\D/g, '').slice(0, 10) })}
                    placeholder="10-digit mobile number"
                    type="tel"
                  />
                </div>
                <button
                  onClick={() => {
                    if (personalInfo.fullName && personalInfo.email && personalInfo.phone.length === 10) {
                      setStep(2);
                    }
                  }}
                  className="mt-6 btn-primary w-full py-3"
                >
                  Continue to Delivery
                </button>
              </div>
            )}

            {/* Step 2: Address */}
            {step === 2 && (
              <div className="bg-white border border-brand-beige p-6 animate-fade-in">
                <div className="flex items-center gap-3 mb-6">
                  <button onClick={() => setStep(1)} className="text-brand-taupe hover:text-brand-brown">←</button>
                  <h2 className="font-serif text-xl font-bold text-brand-brown">Delivery Address</h2>
                </div>
                <div className="space-y-4">
                  <FormField
                    label="House / Flat / Apartment Number *"
                    value={address.houseNumber}
                    onChange={(v) => setAddress({ ...address, houseNumber: v })}
                    placeholder="e.g., Flat 201, Sunshine Apartments"
                  />
                  <FormField
                    label="Street / Area / Locality *"
                    value={address.street}
                    onChange={(v) => setAddress({ ...address, street: v })}
                    placeholder="Enter street or area"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      label="City *"
                      value={address.city}
                      onChange={(v) => setAddress({ ...address, city: v })}
                      placeholder="City"
                    />
                    <FormField
                      label="PIN Code *"
                      value={address.pinCode}
                      onChange={(v) => setAddress({ ...address, pinCode: v.replace(/\D/g, '').slice(0, 6) })}
                      placeholder="6-digit PIN"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-brand-brown mb-1">State *</label>
                    <div className="relative">
                      <select
                        value={address.state}
                        onChange={(e) => setAddress({ ...address, state: e.target.value })}
                        className="select-field"
                      >
                        <option value="">Select State</option>
                        {indianStates.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    if (address.houseNumber && address.street && address.city && address.state && address.pinCode.length === 6) {
                      setStep(3);
                    }
                  }}
                  className="mt-6 btn-primary w-full py-3"
                >
                  Continue to Payment
                </button>
              </div>
            )}

            {/* Step 3: Payment */}
            {step === 3 && (
              <div className="bg-white border border-brand-beige p-6 animate-fade-in">
                <div className="flex items-center gap-3 mb-6">
                  <button onClick={() => setStep(2)} className="text-brand-taupe hover:text-brand-brown">←</button>
                  <h2 className="font-serif text-xl font-bold text-brand-brown">Payment Method</h2>
                </div>
                <div className="space-y-3">
                  <PaymentOption
                    id="upi"
                    label="UPI"
                    desc="PhonePe, GPay, Paytm, etc."
                    Icon={Smartphone}
                    selected={paymentMethod === 'upi'}
                    onSelect={() => setPaymentMethod('upi')}
                  />
                  <PaymentOption
                    id="card"
                    label="Debit / Credit Card"
                    desc="Visa, Mastercard, RuPay"
                    Icon={CreditCard}
                    selected={paymentMethod === 'card'}
                    onSelect={() => setPaymentMethod('card')}
                  />
                  <PaymentOption
                    id="cod"
                    label="Cash on Delivery"
                    desc="Pay when your order arrives"
                    Icon={Truck}
                    selected={paymentMethod === 'cod'}
                    onSelect={() => setPaymentMethod('cod')}
                  />
                </div>

                {paymentMethod === 'upi' && (
                  <div className="mt-4 p-3 bg-brand-cream border border-brand-beige text-sm text-brand-taupe">
                    UPI payment will be simulated for demo. In production, integrate Razorpay for live payments.
                  </div>
                )}
                {paymentMethod === 'card' && (
                  <div className="mt-4 space-y-3">
                    <input className="input-field" placeholder="Card Number" maxLength={19} />
                    <div className="grid grid-cols-2 gap-3">
                      <input className="input-field" placeholder="MM/YY" maxLength={5} />
                      <input className="input-field" placeholder="CVV" maxLength={3} type="password" />
                    </div>
                    <input className="input-field" placeholder="Cardholder Name" />
                    <p className="text-xs text-brand-taupe">Demo mode: card details are not processed.</p>
                  </div>
                )}

                <button onClick={() => setStep(4)} className="mt-6 btn-primary w-full py-3">
                  Review Order
                </button>
              </div>
            )}

            {/* Step 4: Review */}
            {step === 4 && (
              <div className="bg-white border border-brand-beige p-6 animate-fade-in">
                <div className="flex items-center gap-3 mb-6">
                  <button onClick={() => setStep(3)} className="text-brand-taupe hover:text-brand-brown">←</button>
                  <h2 className="font-serif text-xl font-bold text-brand-brown">Review Order</h2>
                </div>

                {/* Delivery info */}
                <div className="mb-6 p-4 bg-brand-cream border border-brand-beige text-sm space-y-1">
                  <p className="font-semibold text-brand-brown">Delivering to:</p>
                  <p className="text-brand-taupe">{personalInfo.fullName} · {personalInfo.phone}</p>
                  <p className="text-brand-taupe">{address.houseNumber}, {address.street}, {address.city} - {address.pinCode}, {address.state}</p>
                  <p className="text-brand-brown font-medium mt-2">Payment: {paymentMethod === 'cod' ? 'Cash on Delivery' : paymentMethod === 'upi' ? 'UPI' : 'Debit/Credit Card'}</p>
                </div>

                {/* Items */}
                <div className="space-y-3 mb-6">
                  {items.map((item) => (
                    <div key={`${item.product.id}-${item.size}`} className="flex gap-3 items-center">
                      <img src={item.product.images[0]} alt={item.product.name} className="w-14 h-16 object-cover"
                        onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=100&q=70'; }} />
                      <div className="flex-1 text-sm">
                        <p className="font-semibold text-brand-brown line-clamp-1">{item.product.name}</p>
                        <p className="text-brand-taupe text-xs">Size: {item.size} · Qty: {item.quantity}</p>
                      </div>
                      <span className="font-bold text-brand-brown text-sm">{formatPrice(item.product.sellingPrice * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-brand-cream border border-brand-beige p-3 text-sm text-brand-taupe mb-5">
                  ⚠️ This is a demo checkout. No real payment will be processed.
                </div>

                <button
                  onClick={handlePlaceOrder}
                  disabled={loading}
                  className="w-full btn-primary py-4 text-base flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <span className="animate-spin">⏳</span> Placing Order...
                    </>
                  ) : (
                    `Place Order — ${formatPrice(finalTotal)}`
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white border border-brand-beige p-5 sticky top-24">
              <h3 className="font-serif text-lg font-bold text-brand-brown mb-4 pb-3 border-b border-brand-beige">
                Order Summary
              </h3>
              {items.map((item) => (
                <div key={`${item.product.id}-${item.size}`} className="flex gap-2 mb-3">
                  <img src={item.product.images[0]} alt={item.product.name} className="w-12 h-14 object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=100&q=70'; }} />
                  <div className="flex-1 text-xs">
                    <p className="font-semibold text-brand-brown line-clamp-2">{item.product.name}</p>
                    <p className="text-brand-taupe">Qty: {item.quantity} · {item.size}</p>
                    <p className="font-bold text-brand-brown">{formatPrice(item.product.sellingPrice * item.quantity)}</p>
                  </div>
                </div>
              ))}
              <div className="border-t border-brand-beige pt-3 space-y-2 text-sm mt-3">
                <div className="flex justify-between text-brand-brown">
                  <span>Subtotal</span><span>{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span>Discount</span><span>-{formatPrice(discount())}</span>
                </div>
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Coupon</span><span>-{formatPrice(couponDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-brand-brown">
                  <span>Shipping</span><span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between font-bold text-brand-brown text-base border-t border-brand-beige pt-2">
                  <span>Total</span><span>{formatPrice(finalTotal)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FormField({
  label, value, onChange, placeholder, type = 'text'
}: { label: string; value: string; onChange: (v: string) => void; placeholder: string; type?: string }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-brand-brown mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="input-field"
      />
    </div>
  );
}

function PaymentOption({
  id, label, desc, Icon, selected, onSelect
}: { id: string; label: string; desc: string; Icon: React.ElementType; selected: boolean; onSelect: () => void }) {
  return (
    <label
      htmlFor={id}
      className={`flex items-center gap-4 p-4 border cursor-pointer transition-colors ${
        selected ? 'border-brand-gold bg-brand-cream' : 'border-brand-beige hover:border-brand-brown'
      }`}
    >
      <input type="radio" id={id} name="payment" checked={selected} onChange={onSelect} className="text-brand-gold" />
      <Icon size={20} className={selected ? 'text-brand-gold' : 'text-brand-taupe'} />
      <div>
        <p className="text-sm font-semibold text-brand-brown">{label}</p>
        <p className="text-xs text-brand-taupe">{desc}</p>
      </div>
    </label>
  );
}
