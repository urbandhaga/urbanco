import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import { useState } from 'react';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { formatPrice } from '../utils/helpers';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, subtotal, discount, total, couponCode, couponDiscount, applyCoupon, removeCoupon } = useCartStore();
  const { addToWishlist } = useWishlistStore();
  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState('');

  const shipping = items.reduce((sum, i) => sum + i.product.sellingPrice * i.quantity, 0) > 999 ? 0 : 99;
  const cartSubtotal = items.reduce((sum, i) => sum + i.product.sellingPrice * i.quantity, 0);

  const handleApplyCoupon = () => {
    applyCoupon(couponInput);
    setCouponInput('');
  };

  const moveToWishlist = (item: typeof items[0]) => {
    addToWishlist(item.product);
    removeFromCart(item.product.id, item.size, item.color);
  };

  if (items.length === 0) {
    return (
      <div className="bg-brand-ivory min-h-screen flex items-center justify-center">
        <div className="text-center px-6">
          <ShoppingBag size={64} className="text-brand-beige mx-auto mb-6" />
          <h2 className="font-serif text-3xl font-bold text-brand-brown mb-3">Your bag is empty</h2>
          <p className="text-brand-taupe mb-8">Looks like you haven't added anything to your bag yet.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/women" className="btn-primary">Shop Women</Link>
            <Link to="/men" className="btn-outline">Shop Men</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-brand-ivory min-h-screen">
      <div className="bg-white border-b border-brand-beige py-3 px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto flex items-center gap-2 text-sm">
          <Link to="/" className="breadcrumb-item">Home</Link>
          <span>/</span>
          <span className="text-brand-brown font-medium">Shopping Bag</span>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 py-8">
        <h1 className="font-serif text-2xl md:text-3xl font-bold text-brand-brown mb-8">
          Shopping Bag ({items.reduce((s, i) => s + i.quantity, 0)} items)
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={`${item.product.id}-${item.size}-${item.color}`} className="bg-white border border-brand-beige p-4 md:p-5">
                <div className="flex gap-4">
                  {/* Product image */}
                  <Link to={`/product/${item.product.id}`} className="flex-shrink-0">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-24 md:w-28 h-32 md:h-36 object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&q=70';
                      }}
                    />
                  </Link>

                  {/* Product details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <div>
                        <Link to={`/product/${item.product.id}`}>
                          <h3 className="font-semibold text-brand-brown text-sm md:text-base hover:text-brand-gold line-clamp-2">
                            {item.product.name}
                          </h3>
                        </Link>
                        <p className="text-xs text-brand-taupe mt-1">
                          {item.product.category} · {item.size} · {item.color}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                        className="text-brand-taupe hover:text-red-500 transition-colors flex-shrink-0 p-1"
                        aria-label="Remove"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center gap-4 flex-wrap">
                      {/* Price */}
                      <div>
                        <span className="font-bold text-brand-brown">
                          {formatPrice(item.product.sellingPrice)}
                        </span>
                        <span className="text-xs text-brand-taupe line-through ml-2">
                          {formatPrice(item.product.originalPrice)}
                        </span>
                        <span className="text-xs text-green-600 ml-1 font-semibold">
                          {item.product.discount}% off
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between flex-wrap gap-3">
                      {/* Quantity */}
                      <div className="flex items-center border border-brand-beige">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                          className="px-2 py-1 text-brand-brown hover:bg-brand-cream transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="px-4 py-1 text-brand-brown text-sm font-semibold border-x border-brand-beige">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                          className="px-2 py-1 text-brand-brown hover:bg-brand-cream transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      {/* Item total */}
                      <span className="font-bold text-brand-brown">
                        {formatPrice(item.product.sellingPrice * item.quantity)}
                      </span>

                      {/* Move to wishlist */}
                      <button
                        onClick={() => moveToWishlist(item)}
                        className="text-xs text-brand-gold hover:underline"
                      >
                        Move to Wishlist
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Coupon section */}
            <div className="bg-white border border-brand-beige p-5">
              <h3 className="font-semibold text-brand-brown mb-3 flex items-center gap-2">
                <Tag size={16} className="text-brand-gold" /> Apply Coupon
              </h3>
              {couponCode ? (
                <div className="flex items-center justify-between bg-green-50 border border-green-200 px-4 py-3">
                  <span className="text-sm text-green-700 font-semibold">
                    ✓ {couponCode} applied — Saved {formatPrice(couponDiscount)}
                  </span>
                  <button onClick={removeCoupon} className="text-xs text-red-500 hover:underline">
                    Remove
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    placeholder="Enter coupon code"
                    className="flex-1 input-field py-2"
                    onKeyDown={(e) => e.key === 'Enter' && handleApplyCoupon()}
                  />
                  <button
                    onClick={handleApplyCoupon}
                    className="px-5 py-2 bg-brand-brown text-brand-cream text-sm font-semibold hover:bg-brand-chocolate transition-colors"
                  >
                    Apply
                  </button>
                </div>
              )}
              <p className="text-xs text-brand-taupe mt-2">
                Try: URBAN10, NEWUSER, DHAAGAA20
              </p>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-brand-beige p-5 sticky top-24">
              <h3 className="font-serif text-lg font-bold text-brand-brown mb-5 pb-3 border-b border-brand-beige">
                Order Summary
              </h3>

              <div className="space-y-3 text-sm">
                <SummaryRow label={`Subtotal (${items.reduce((s, i) => s + i.quantity, 0)} items)`} value={formatPrice(subtotal())} />
                <SummaryRow label="Product Discount" value={`-${formatPrice(discount())}`} valueClass="text-green-600" />
                {couponCode && (
                  <SummaryRow label={`Coupon (${couponCode})`} value={`-${formatPrice(couponDiscount)}`} valueClass="text-green-600" />
                )}
                <SummaryRow
                  label="Delivery Charges"
                  value={shipping === 0 ? 'FREE' : formatPrice(shipping)}
                  valueClass={shipping === 0 ? 'text-green-600 font-semibold' : ''}
                />
              </div>

              <div className="border-t border-brand-beige mt-4 pt-4">
                <SummaryRow
                  label="Total Amount"
                  value={formatPrice(cartSubtotal - couponDiscount + shipping)}
                  bold
                />
                {(discount() + couponDiscount) > 0 && (
                  <p className="text-green-600 text-xs font-semibold mt-2 text-center">
                    🎉 You save {formatPrice(discount() + couponDiscount)} on this order!
                  </p>
                )}
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full mt-5 btn-primary flex items-center justify-center gap-2 py-4"
              >
                Proceed to Checkout <ArrowRight size={16} />
              </button>

              <div className="mt-4 flex justify-center gap-4 text-xs text-brand-taupe">
                <span>🔒 Secure Checkout</span>
                <span>✓ 100% Safe</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryRow({
  label, value, valueClass = '', bold = false
}: { label: string; value: string; valueClass?: string; bold?: boolean }) {
  return (
    <div className={`flex justify-between ${bold ? 'font-bold text-base text-brand-brown' : 'text-brand-brown'}`}>
      <span>{label}</span>
      <span className={valueClass}>{value}</span>
    </div>
  );
}
