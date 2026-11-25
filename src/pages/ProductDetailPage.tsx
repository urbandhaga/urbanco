import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Heart, ShoppingBag, Share2, ChevronLeft, ChevronRight, Star,
  MapPin, Truck, RefreshCw, Shield, ChevronDown, ChevronUp,
} from 'lucide-react';
import { products } from '../data/products';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { formatPrice } from '../utils/helpers';
import ProductCard from '../components/product/ProductCard';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [pinCode, setPinCode] = useState('');
  const [pinChecked, setPinChecked] = useState(false);
  const [descOpen, setDescOpen] = useState(true);
  const [fabricOpen, setFabricOpen] = useState(false);
  const [careOpen, setCareOpen] = useState(false);
  const [sizeError, setSizeError] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const { addToCart } = useCartStore();
  const { toggleWishlist, isInWishlist } = useWishlistStore();

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-ivory">
        <div className="text-center">
          <h2 className="font-serif text-2xl text-brand-brown mb-4">Product Not Found</h2>
          <Link to="/" className="btn-primary">Back to Home</Link>
        </div>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);
  const similarProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      setTimeout(() => setSizeError(false), 2000);
      return;
    }
    addToCart(product, selectedSize, selectedColor || product.colors[0], quantity);
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      setSizeError(true);
      setTimeout(() => setSizeError(false), 2000);
      return;
    }
    addToCart(product, selectedSize, selectedColor || product.colors[0], quantity);
    navigate('/checkout');
  };

  const handlePinCheck = () => {
    if (pinCode.length === 6) setPinChecked(true);
  };

  const prevImage = () => setSelectedImage((i) => (i - 1 + product.images.length) % product.images.length);
  const nextImage = () => setSelectedImage((i) => (i + 1) % product.images.length);

  return (
    <div className="bg-brand-ivory min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-brand-beige py-3 px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto flex items-center gap-2 text-sm flex-wrap">
          <Link to="/" className="breadcrumb-item">Home</Link>
          <span className="text-brand-beige">/</span>
          <Link to={`/${product.gender}`} className="breadcrumb-item capitalize">{product.gender}</Link>
          <span className="text-brand-beige">/</span>
          <Link to={`/category/${product.category.toLowerCase().replace(/ /g, '-')}`} className="breadcrumb-item">{product.category}</Link>
          <span className="text-brand-beige">/</span>
          <span className="text-brand-brown font-medium truncate max-w-xs">{product.name}</span>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* ===== LEFT: Image Gallery ===== */}
          <div className="flex gap-3">
            {/* Thumbnails */}
            <div className="hidden md:flex flex-col gap-2 w-20">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-20 h-24 border-2 overflow-hidden transition-all ${
                    selectedImage === i ? 'border-brand-gold' : 'border-transparent hover:border-brand-beige'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Main image */}
            <div className="relative flex-1 bg-brand-cream overflow-hidden">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-[500px] md:h-[600px] object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80';
                }}
              />
              {/* Nav arrows */}
              {product.images.length > 1 && (
                <>
                  <button onClick={prevImage} className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 shadow flex items-center justify-center hover:bg-white transition-colors">
                    <ChevronLeft size={16} />
                  </button>
                  <button onClick={nextImage} className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 shadow flex items-center justify-center hover:bg-white transition-colors">
                    <ChevronRight size={16} />
                  </button>
                </>
              )}
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isNewArrival && (
                  <span className="bg-brand-brown text-brand-gold text-xs font-bold px-2 py-0.5">NEW</span>
                )}
                <span className="bg-red-600 text-white text-xs font-bold px-2 py-0.5">
                  {product.discount}% OFF
                </span>
              </div>
              {/* Mobile dots */}
              <div className="md:hidden flex gap-1 absolute bottom-3 left-1/2 -translate-x-1/2">
                {product.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-1.5 h-1.5 rounded-full transition-all ${i === selectedImage ? 'bg-brand-gold w-4' : 'bg-white/70'}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* ===== RIGHT: Product Info ===== */}
          <div className="space-y-5">
            <div>
              <p className="text-xs text-brand-gold uppercase tracking-widest font-semibold">{product.category}</p>
              <h1 className="font-serif text-2xl md:text-3xl font-bold text-brand-brown mt-1">{product.name}</h1>
              <p className="text-xs text-brand-taupe mt-1">SKU: {product.sku}</p>
            </div>

            {/* Rating (decorative) */}
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className={i < 4 ? 'text-brand-gold fill-brand-gold' : 'text-brand-beige'} />
                ))}
              </div>
              <span className="text-xs text-brand-taupe">(127 reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4 py-3 border-y border-brand-beige">
              <span className="font-bold text-2xl text-brand-brown">{formatPrice(product.sellingPrice)}</span>
              <span className="text-brand-taupe line-through text-lg">{formatPrice(product.originalPrice)}</span>
              <span className="bg-green-100 text-green-700 text-sm font-bold px-2 py-0.5">
                {product.discount}% OFF
              </span>
            </div>

            {/* Color selector */}
            <div>
              <p className="text-sm font-semibold text-brand-brown mb-2">
                Color: <span className="font-normal text-brand-taupe">{selectedColor || 'Select Color'}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-3 py-1.5 text-sm border transition-colors ${
                      selectedColor === color
                        ? 'border-brand-brown bg-brand-brown text-brand-cream'
                        : 'border-brand-beige text-brand-brown hover:border-brand-brown'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className={`text-sm font-semibold ${sizeError ? 'text-red-500' : 'text-brand-brown'}`}>
                  Size: <span className="font-normal text-brand-taupe">{selectedSize || (sizeError ? '⚠️ Please select a size' : 'Select Size')}</span>
                </p>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="text-xs text-brand-gold hover:underline"
                >
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`size-btn ${selectedSize === size ? 'size-btn-active' : ''}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <p className="text-sm font-semibold text-brand-brown mb-2">Quantity</p>
              <div className="flex items-center border border-brand-beige w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-brand-brown hover:bg-brand-cream transition-colors"
                >
                  −
                </button>
                <span className="px-5 py-2 text-brand-brown font-semibold border-x border-brand-beige">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(10, quantity + 1))}
                  className="px-3 py-2 text-brand-brown hover:bg-brand-cream transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Stock status */}
            <p className={`text-sm font-medium ${product.stockQuantity > 10 ? 'text-green-600' : product.stockQuantity > 0 ? 'text-orange-500' : 'text-red-500'}`}>
              {product.stockQuantity > 10
                ? '✓ In Stock'
                : product.stockQuantity > 0
                ? `⚡ Only ${product.stockQuantity} left!`
                : '✗ Out of Stock'}
            </p>

            {/* Action buttons */}
            <div className="flex gap-3 flex-wrap">
              <button
                onClick={handleAddToCart}
                disabled={product.stockQuantity === 0}
                className="flex-1 min-w-40 flex items-center justify-center gap-2 btn-outline disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingBag size={16} />
                Add to Bag
              </button>
              <button
                onClick={handleBuyNow}
                disabled={product.stockQuantity === 0}
                className="flex-1 min-w-40 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Buy Now
              </button>
              <button
                onClick={() => toggleWishlist(product)}
                className={`px-4 py-3 border transition-colors ${
                  inWishlist
                    ? 'border-red-400 bg-red-50 text-red-500'
                    : 'border-brand-beige text-brand-brown hover:border-brand-brown'
                }`}
                aria-label="Wishlist"
              >
                <Heart size={18} fill={inWishlist ? 'currentColor' : 'none'} />
              </button>
              <button className="px-4 py-3 border border-brand-beige text-brand-brown hover:border-brand-brown transition-colors">
                <Share2 size={18} />
              </button>
            </div>

            {/* PIN code checker */}
            <div className="bg-white border border-brand-beige p-4">
              <p className="text-sm font-semibold text-brand-brown mb-2 flex items-center gap-2">
                <MapPin size={15} className="text-brand-gold" /> Check Delivery
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={pinCode}
                  onChange={(e) => setPinCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="Enter PIN code"
                  className="flex-1 border border-brand-beige px-3 py-2 text-sm focus:outline-none focus:border-brand-gold"
                />
                <button
                  onClick={handlePinCheck}
                  className="px-4 py-2 bg-brand-brown text-brand-cream text-sm hover:bg-brand-chocolate transition-colors"
                >
                  Check
                </button>
              </div>
              {pinChecked && pinCode.length === 6 && (
                <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                  <Truck size={14} /> Delivery available. Expected by {new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}
                </p>
              )}
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { Icon: Truck, text: 'Free delivery above ₹999' },
                { Icon: RefreshCw, text: 'Easy 7-day returns' },
                { Icon: Shield, text: 'Secure payments' },
              ].map(({ Icon, text }) => (
                <div key={text} className="text-center">
                  <Icon size={18} className="text-brand-gold mx-auto mb-1" />
                  <p className="text-xs text-brand-taupe">{text}</p>
                </div>
              ))}
            </div>

            {/* Product details accordion */}
            <div className="border-t border-brand-beige pt-4 space-y-3">
              <AccordionItem
                title="Product Description"
                isOpen={descOpen}
                onToggle={() => setDescOpen(!descOpen)}
              >
                <p className="text-sm text-brand-taupe leading-relaxed">{product.description}</p>
              </AccordionItem>

              {product.fabric && (
                <AccordionItem
                  title="Fabric & Material"
                  isOpen={fabricOpen}
                  onToggle={() => setFabricOpen(!fabricOpen)}
                >
                  <p className="text-sm text-brand-taupe">{product.fabric}</p>
                </AccordionItem>
              )}

              {product.washCare && product.washCare.length > 0 && (
                <AccordionItem
                  title="Wash & Care"
                  isOpen={careOpen}
                  onToggle={() => setCareOpen(!careOpen)}
                >
                  <ul className="space-y-1">
                    {product.washCare.map((inst) => (
                      <li key={inst} className="text-sm text-brand-taupe flex items-start gap-2">
                        <span className="text-brand-gold mt-1">•</span> {inst}
                      </li>
                    ))}
                  </ul>
                </AccordionItem>
              )}
            </div>
          </div>
        </div>

        {/* Similar products */}
        {similarProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="section-title mb-2">YOU MAY ALSO LIKE</h2>
            <div className="gold-divider" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              {similarProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setSizeGuideOpen(false)}
        >
          <div
            className="bg-white border border-brand-gold max-w-lg w-full p-6 animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-xl font-bold text-brand-brown">Size Guide (Inches)</h3>
              <button
                onClick={() => setSizeGuideOpen(false)}
                className="text-brand-taupe hover:text-brand-brown text-sm font-semibold"
              >
                ✕ Close
              </button>
            </div>
            <table className="w-full text-sm border border-brand-beige text-left">
              <thead className="bg-brand-cream text-brand-brown">
                <tr>
                  <th className="p-2.5 border-b border-brand-beige">Size</th>
                  <th className="p-2.5 border-b border-brand-beige">Chest / Bust</th>
                  <th className="p-2.5 border-b border-brand-beige">Waist</th>
                  <th className="p-2.5 border-b border-brand-beige">Hip</th>
                </tr>
              </thead>
              <tbody className="text-brand-taupe">
                {[
                  ['XS', '34"', '26"', '36"'],
                  ['S', '36"', '28"', '38"'],
                  ['M', '38"', '30"', '40"'],
                  ['L', '40"', '32"', '42"'],
                  ['XL', '42"', '34"', '44"'],
                  ['XXL', '44"', '36"', '46"'],
                ].map(([s, c, w, h]) => (
                  <tr key={s} className="border-b border-brand-beige">
                    <td className="p-2.5 font-semibold text-brand-brown">{s}</td>
                    <td className="p-2.5">{c}</td>
                    <td className="p-2.5">{w}</td>
                    <td className="p-2.5">{h}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function AccordionItem({
  title, isOpen, onToggle, children,
}: {
  title: string; isOpen: boolean; onToggle: () => void; children: React.ReactNode;
}) {
  return (
    <div className="border border-brand-beige">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-brand-brown hover:bg-brand-cream/50 transition-colors"
      >
        {title}
        {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>
      {isOpen && (
        <div className="px-4 pb-4 pt-2 border-t border-brand-beige animate-fade-in">
          {children}
        </div>
      )}
    </div>
  );
}
