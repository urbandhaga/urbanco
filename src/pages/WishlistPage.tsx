import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useWishlistStore } from '../store/wishlistStore';
import { useCartStore } from '../store/cartStore';
import { formatPrice } from '../utils/helpers';

export default function WishlistPage() {
  const { items, removeFromWishlist } = useWishlistStore();
  const { addToCart } = useCartStore();

  const moveToCart = (product: typeof items[0]) => {
    addToCart(product, product.sizes[0], product.colors[0]);
    removeFromWishlist(product.id);
  };

  if (items.length === 0) {
    return (
      <div className="bg-brand-ivory min-h-screen flex items-center justify-center">
        <div className="text-center px-6">
          <Heart size={64} className="text-brand-beige mx-auto mb-6" />
          <h2 className="font-serif text-3xl font-bold text-brand-brown mb-3">Your wishlist is empty</h2>
          <p className="text-brand-taupe mb-8">Save items you love to your wishlist and find them here.</p>
          <Link to="/" className="btn-primary">Start Shopping</Link>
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
          <span className="text-brand-brown font-medium">My Wishlist</span>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 py-8">
        <h1 className="font-serif text-2xl md:text-3xl font-bold text-brand-brown mb-8">
          My Wishlist ({items.length} items)
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {items.map((product) => (
            <div key={product.id} className="bg-white border border-brand-beige group">
              <div className="relative overflow-hidden">
                <Link to={`/product/${product.id}`}>
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=70';
                    }}
                  />
                </Link>
                <button
                  onClick={() => removeFromWishlist(product.id)}
                  className="absolute top-3 right-3 w-8 h-8 bg-white shadow flex items-center justify-center text-red-500 hover:bg-red-50 transition-colors"
                >
                  <Trash2 size={14} />
                </button>
                {product.isNewArrival && (
                  <span className="absolute top-3 left-3 bg-brand-brown text-brand-gold text-xs font-bold px-2 py-0.5">
                    NEW
                  </span>
                )}
              </div>

              <div className="p-3">
                <Link to={`/product/${product.id}`}>
                  <h3 className="text-sm font-semibold text-brand-brown hover:text-brand-gold line-clamp-2 mb-2">
                    {product.name}
                  </h3>
                </Link>
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-bold text-brand-brown">{formatPrice(product.sellingPrice)}</span>
                  <span className="text-xs text-brand-taupe line-through">{formatPrice(product.originalPrice)}</span>
                  <span className="text-xs text-green-600 font-semibold">{product.discount}% off</span>
                </div>
                <button
                  onClick={() => moveToCart(product)}
                  className="w-full flex items-center justify-center gap-2 py-2 bg-brand-brown text-brand-cream text-xs font-semibold uppercase tracking-widest hover:bg-brand-chocolate transition-colors"
                >
                  <ShoppingBag size={12} />
                  Move to Bag
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
