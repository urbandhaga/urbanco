import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product } from '../types';
import toast from 'react-hot-toast';

interface CartStore {
  items: CartItem[];
  addToCart: (product: Product, size: string, color: string, quantity?: number) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: () => number;
  subtotal: () => number;
  discount: () => number;
  total: () => number;
  couponCode: string;
  couponDiscount: number;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
}

const COUPONS: Record<string, { type: 'percentage' | 'fixed'; value: number; minOrder: number; maxDiscount?: number }> = {
  URBAN10: { type: 'percentage', value: 10, minOrder: 999, maxDiscount: 300 },
  NEWUSER: { type: 'fixed', value: 200, minOrder: 799 },
  DHAAGAA20: { type: 'percentage', value: 20, minOrder: 1999, maxDiscount: 500 },
};

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      couponCode: '',
      couponDiscount: 0,

      addToCart: (product, size, color, quantity = 1) => {
        const existing = get().items.find(
          (i) => i.product.id === product.id && i.size === size && i.color === color
        );
        if (existing) {
          set((state) => ({
            items: state.items.map((i) =>
              i.product.id === product.id && i.size === size && i.color === color
                ? { ...i, quantity: i.quantity + quantity }
                : i
            ),
          }));
        } else {
          set((state) => ({
            items: [...state.items, { product, size, color, quantity }],
          }));
        }
        toast.success(`${product.name} added to bag!`);
      },

      removeFromCart: (productId, size, color) => {
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.product.id === productId && i.size === size && i.color === color)
          ),
        }));
        toast.success('Item removed from bag');
      },

      updateQuantity: (productId, size, color, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId, size, color);
          return;
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.product.id === productId && i.size === size && i.color === color
              ? { ...i, quantity }
              : i
          ),
        }));
      },

      clearCart: () => set({ items: [], couponCode: '', couponDiscount: 0 }),

      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),

      subtotal: () =>
        get().items.reduce((sum, i) => sum + i.product.originalPrice * i.quantity, 0),

      discount: () =>
        get().items.reduce(
          (sum, i) =>
            sum + (i.product.originalPrice - i.product.sellingPrice) * i.quantity,
          0
        ),

      total: () => {
        const subtotal = get().items.reduce(
          (sum, i) => sum + i.product.sellingPrice * i.quantity,
          0
        );
        const couponDiscount = get().couponDiscount;
        const shipping = subtotal > 999 ? 0 : 99;
        return Math.max(0, subtotal - couponDiscount + shipping);
      },

      applyCoupon: (code) => {
        const upper = code.toUpperCase().trim();
        const coupon = COUPONS[upper];
        if (!coupon) {
          toast.error('Invalid coupon code');
          return false;
        }
        const subtotal = get().items.reduce(
          (sum, i) => sum + i.product.sellingPrice * i.quantity,
          0
        );
        if (subtotal < coupon.minOrder) {
          toast.error(`Minimum order ₹${coupon.minOrder} required`);
          return false;
        }
        let discount = 0;
        if (coupon.type === 'percentage') {
          discount = (subtotal * coupon.value) / 100;
          if (coupon.maxDiscount) discount = Math.min(discount, coupon.maxDiscount);
        } else {
          discount = coupon.value;
        }
        set({ couponCode: upper, couponDiscount: discount });
        toast.success(`Coupon applied! You saved ₹${discount.toFixed(0)}`);
        return true;
      },

      removeCoupon: () => {
        set({ couponCode: '', couponDiscount: 0 });
        toast.success('Coupon removed');
      },
    }),
    { name: 'urban-dhaagaa-cart' }
  )
);
