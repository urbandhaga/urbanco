import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { Product } from '../../types';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { formatPrice } from '../../utils/helpers';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export default function ProductCard({ product, compact = false }: ProductCardProps) {
  const { addToCart } = useCartStore();
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultSize = product.sizes[0];
    const defaultColor = product.colors[0];
    addToCart(product, defaultSize, defaultColor);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card group block">
      {/* Image container */}
      <div className="relative overflow-hidden bg-brand-cream">
        <img
          src={product.images[0]}
          alt={product.name}
          className={`product-card-img ${compact ? 'h-56' : 'h-72 md:h-80'}`}
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=70';
          }}
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNewArrival && (
            <span className="bg-brand-brown text-brand-gold text-xs font-bold px-2 py-0.5 uppercase tracking-wide">
              New
            </span>
          )}
          {product.discount >= 40 && (
            <span className="bg-red-600 text-white text-xs font-bold px-2 py-0.5">
              {product.discount}% off
            </span>
          )}
          {product.stockQuantity <= 5 && product.stockQuantity > 0 && (
            <span className="bg-orange-500 text-white text-xs font-bold px-2 py-0.5">
              Almost Gone
            </span>
          )}
          {product.stockQuantity === 0 && (
            <span className="bg-gray-500 text-white text-xs font-bold px-2 py-0.5">
              Out of Stock
            </span>
          )}
        </div>

        {/* Action buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={handleWishlist}
            className={`w-9 h-9 bg-white shadow-md flex items-center justify-center hover:scale-110 transition-transform ${
              inWishlist ? 'text-red-500' : 'text-brand-brown'
            }`}
            aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart size={16} fill={inWishlist ? 'currentColor' : 'none'} />
          </button>
          <Link
            to={`/product/${product.id}`}
            className="w-9 h-9 bg-white shadow-md flex items-center justify-center text-brand-brown hover:scale-110 transition-transform"
            aria-label="Quick view"
          >
            <Eye size={16} />
          </Link>
        </div>

        {/* Quick add to bag overlay */}
        {product.stockQuantity > 0 && (
          <div className="absolute bottom-0 left-0 right-0 bg-brand-brown text-brand-cream text-sm text-center py-2.5 font-semibold uppercase tracking-widest translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center gap-2 cursor-pointer"
            onClick={handleAddToCart}
          >
            <ShoppingBag size={14} />
            Quick Add
          </div>
        )}
      </div>

      {/* Product info */}
      <div className="p-3 md:p-4">
        <h3 className="text-sm font-semibold text-brand-brown line-clamp-2 leading-tight mb-2 hover:text-brand-gold transition-colors">
          {product.name}
        </h3>

        {/* Sizes */}
        {!compact && (
          <div className="flex flex-wrap gap-1 mb-2">
            {product.sizes.slice(0, 5).map((size) => (
              <span key={size} className="text-xs text-brand-taupe border border-brand-beige px-1.5 py-0.5">
                {size}
              </span>
            ))}
            {product.sizes.length > 5 && (
              <span className="text-xs text-brand-taupe">+{product.sizes.length - 5}</span>
            )}
          </div>
        )}

        {/* Price */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-bold text-brand-brown">
            {formatPrice(product.sellingPrice)}
          </span>
          <span className="text-xs text-brand-taupe line-through">
            {formatPrice(product.originalPrice)}
          </span>
          <span className="text-xs text-green-600 font-semibold">
            {product.discount}% off
          </span>
        </div>
      </div>
    </Link>
  );
}
