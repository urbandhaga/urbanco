// Product types
export interface Product {
  id: string;
  name: string;
  category: string;
  gender: 'men' | 'women' | 'unisex';
  description: string;
  sellingPrice: number;
  originalPrice: number;
  discount: number;
  images: string[];
  sizes: string[];
  colors: string[];
  stockQuantity: number;
  status: 'active' | 'draft' | 'out_of_stock';
  isNewArrival: boolean;
  isBestSeller: boolean;
  isFeatured: boolean;
  tags: string[];
  fabric?: string;
  washCare?: string[];
  sku: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  size: string;
  color: string;
}

export interface WishlistItem {
  product: Product;
  addedAt: Date;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'customer' | 'admin';
  phone?: string;
  avatar?: string;
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  houseNumber: string;
  street: string;
  city: string;
  state: string;
  pinCode: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  address: Address;
  paymentMethod: string;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  couponCode?: string;
  couponDiscount?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderValue: number;
  maxDiscount?: number;
  isActive: boolean;
  expiryDate: Date;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  gender?: 'men' | 'women' | 'unisex';
  image: string;
  description?: string;
  productCount?: number;
}

export interface FilterState {
  gender: string[];
  categories: string[];
  priceRange: [number, number];
  sizes: string[];
  colors: string[];
  availability: string[];
  discountRange: number;
  sortBy: string;
}
