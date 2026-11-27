import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, User, Heart, ShoppingBag, Menu, X, ChevronDown } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { useAuthStore } from '../../store/authStore';

const womenCategories = [
  { name: 'Tops', href: '/category/tops' },
  { name: 'T-Shirts', href: '/category/tshirts' },
  { name: 'Shirts', href: '/category/shirts' },
  { name: 'Dresses', href: '/category/dresses' },
  { name: 'Jeans', href: '/category/jeans' },
  { name: 'Trousers', href: '/category/trousers' },
  { name: 'Co-ord Sets', href: '/category/coord-sets' },
  { name: 'Ethnic Wear', href: '/category/ethnic-wear' },
  { name: 'Casual Wear', href: '/category/casual-wear' },
];

const menCategories = [
  { name: 'T-Shirts', href: '/category/tshirts' },
  { name: 'Shirts', href: '/category/shirts' },
  { name: 'Jeans', href: '/category/jeans' },
  { name: 'Trousers', href: '/category/trousers' },
  { name: 'Hoodies', href: '/category/hoodies' },
  { name: 'Sweatshirts', href: '/category/sweatshirts' },
  { name: 'Jackets', href: '/category/jackets' },
  { name: 'Casual Wear', href: '/category/casual-wear' },
];

const collections = [
  { name: 'The Everyday Edit', href: '/collections/everyday-edit' },
  { name: 'Urban Street Style', href: '/collections/urban-street' },
  { name: 'The Classic Collection', href: '/collections/classic' },
  { name: 'Summer Essentials', href: '/collections/summer' },
  { name: 'Premium Basics', href: '/collections/basics' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaMenu, setMegaMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const cartTotal = useCartStore((s) => s.totalItems());
  const wishlistCount = useWishlistStore((s) => s.items.length);
  const { isAuthenticated, user } = useAuthStore();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMegaMenu(null);
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 bg-brand-ivory transition-shadow duration-300 ${
        scrolled ? 'shadow-md' : ''
      }`}
    >
      {/* Main header */}
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center flex-shrink-0">
            <img
              src="/urban-dhaaga-logo.png"
              alt="Urban Dhaagaa"
              className="h-12 md:h-16 w-auto object-contain"
              onError={(e) => {
                // Fallback if logo not found
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                target.nextElementSibling?.removeAttribute('style');
              }}
            />
            <span
              className="font-serif text-xl font-bold text-brand-brown hidden"
              style={{ display: 'none' }}
            >
              URBAN DHAAGAA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/new-arrivals" className="nav-link">New Arrivals</Link>

            {/* Women mega menu */}
            <div
              className="py-2"
              onMouseEnter={() => setMegaMenu('women')}
              onMouseLeave={() => setMegaMenu(null)}
            >
              <Link
                to="/women"
                onClick={() => setMegaMenu(null)}
                className="nav-link flex items-center gap-1"
              >
                Women <ChevronDown size={14} className={`transition-transform ${megaMenu === 'women' ? 'rotate-180' : ''}`} />
              </Link>
              {megaMenu === 'women' && (
                <div className="mega-menu">
                  <div className="max-w-screen-2xl mx-auto px-8 py-8 grid grid-cols-4 gap-8">
                    <div>
                      <h3 className="font-serif text-lg font-bold text-brand-brown mb-4">Women's Fashion</h3>
                      <ul className="space-y-3">
                        {womenCategories.map((cat) => (
                          <li key={cat.href}>
                            <Link
                              to={cat.href + '?gender=women'}
                              className="text-sm text-brand-brown hover:text-brand-gold transition-colors"
                              onClick={() => setMegaMenu(null)}
                            >
                              {cat.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-bold text-brand-brown mb-4">New In</h3>
                      <ul className="space-y-3">
                        <li><Link to="/new-arrivals?gender=women" className="text-sm text-brand-gold font-semibold" onClick={() => setMegaMenu(null)}>New Arrivals</Link></li>
                        <li><Link to="/best-sellers?gender=women" className="text-sm text-brand-brown hover:text-brand-gold transition-colors" onClick={() => setMegaMenu(null)}>Best Sellers</Link></li>
                        <li><Link to="/sale?gender=women" className="text-sm text-red-600 font-semibold" onClick={() => setMegaMenu(null)}>Sale</Link></li>
                      </ul>
                    </div>
                    <div className="col-span-2">
                      <img
                        src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&q=80"
                        alt="Women's Fashion"
                        className="w-full h-48 object-cover"
                      />
                      <div className="mt-3">
                        <p className="font-serif text-lg font-bold text-brand-brown">Women's Collection</p>
                        <Link
                          to="/women"
                          className="text-sm text-brand-gold hover:underline"
                          onClick={() => setMegaMenu(null)}
                        >
                          Shop All Women →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Men mega menu */}
            <div
              className="py-2"
              onMouseEnter={() => setMegaMenu('men')}
              onMouseLeave={() => setMegaMenu(null)}
            >
              <Link
                to="/men"
                onClick={() => setMegaMenu(null)}
                className="nav-link flex items-center gap-1"
              >
                Men <ChevronDown size={14} className={`transition-transform ${megaMenu === 'men' ? 'rotate-180' : ''}`} />
              </Link>
              {megaMenu === 'men' && (
                <div className="mega-menu">
                  <div className="max-w-screen-2xl mx-auto px-8 py-8 grid grid-cols-4 gap-8">
                    <div>
                      <h3 className="font-serif text-lg font-bold text-brand-brown mb-4">Men's Fashion</h3>
                      <ul className="space-y-3">
                        {menCategories.map((cat) => (
                          <li key={cat.href}>
                            <Link
                              to={cat.href + '?gender=men'}
                              className="text-sm text-brand-brown hover:text-brand-gold transition-colors"
                              onClick={() => setMegaMenu(null)}
                            >
                              {cat.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-bold text-brand-brown mb-4">New In</h3>
                      <ul className="space-y-3">
                        <li><Link to="/new-arrivals?gender=men" className="text-sm text-brand-gold font-semibold" onClick={() => setMegaMenu(null)}>New Arrivals</Link></li>
                        <li><Link to="/best-sellers?gender=men" className="text-sm text-brand-brown hover:text-brand-gold transition-colors" onClick={() => setMegaMenu(null)}>Best Sellers</Link></li>
                        <li><Link to="/sale?gender=men" className="text-sm text-red-600 font-semibold" onClick={() => setMegaMenu(null)}>Sale</Link></li>
                      </ul>
                    </div>
                    <div className="col-span-2">
                      <img
                        src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80"
                        alt="Men's Fashion"
                        className="w-full h-48 object-cover"
                      />
                      <div className="mt-3">
                        <p className="font-serif text-lg font-bold text-brand-brown">Men's Collection</p>
                        <Link
                          to="/men"
                          className="text-sm text-brand-gold hover:underline"
                          onClick={() => setMegaMenu(null)}
                        >
                          Shop All Men →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Collections mega menu */}
            <div
              className="py-2"
              onMouseEnter={() => setMegaMenu('collections')}
              onMouseLeave={() => setMegaMenu(null)}
            >
              <Link
                to="/collections/everyday-edit"
                onClick={() => setMegaMenu(null)}
                className="nav-link flex items-center gap-1"
              >
                Collections <ChevronDown size={14} className={`transition-transform ${megaMenu === 'collections' ? 'rotate-180' : ''}`} />
              </Link>
              {megaMenu === 'collections' && (
                <div className="mega-menu">
                  <div className="max-w-screen-2xl mx-auto px-8 py-8 flex gap-8">
                    <div>
                      <h3 className="font-serif text-lg font-bold text-brand-brown mb-4">Our Collections</h3>
                      <ul className="space-y-3">
                        {collections.map((col) => (
                          <li key={col.href}>
                            <Link
                              to={col.href}
                              className="text-sm text-brand-brown hover:text-brand-gold transition-colors"
                              onClick={() => setMegaMenu(null)}
                            >
                              {col.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link to="/best-sellers" className="nav-link">Best Sellers</Link>
            <Link to="/sale" className="nav-link text-red-600 hover:text-red-700">Sale</Link>
          </nav>

          {/* Right icons */}
          <div className="flex items-center space-x-3 md:space-x-4">
            {/* Search */}
            <div className="relative">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 text-brand-brown hover:text-brand-gold transition-colors"
                aria-label="Search"
              >
                <Search size={20} />
              </button>
              {searchOpen && (
                <div className="absolute right-0 top-full mt-2 w-80 bg-white shadow-xl border border-brand-beige z-50 animate-slide-down">
                  <form onSubmit={handleSearch} className="flex items-center">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search for clothes, brands..."
                      className="flex-1 px-4 py-3 text-sm text-brand-brown placeholder-brand-taupe focus:outline-none"
                      autoFocus
                    />
                    <button type="submit" className="px-4 py-3 bg-brand-brown text-brand-cream hover:bg-brand-chocolate">
                      <Search size={16} />
                    </button>
                  </form>
                </div>
              )}
            </div>

            {/* Account */}
            <Link
              to={isAuthenticated ? '/account' : '/login'}
              className="p-2 text-brand-brown hover:text-brand-gold transition-colors relative"
              aria-label="Account"
            >
              <User size={20} />
              {isAuthenticated && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-brand-gold rounded-full" />
              )}
            </Link>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="p-2 text-brand-brown hover:text-brand-gold transition-colors relative"
              aria-label={`Wishlist (${wishlistCount} items)`}
            >
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-gold text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {wishlistCount > 9 ? '9+' : wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="p-2 text-brand-brown hover:text-brand-gold transition-colors relative"
              aria-label={`Cart (${cartTotal} items)`}
            >
              <ShoppingBag size={20} />
              {cartTotal > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-brown text-brand-cream text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold border border-brand-gold">
                  {cartTotal > 9 ? '9+' : cartTotal}
                </span>
              )}
            </Link>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-brand-brown hover:text-brand-gold transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Gold accent line */}
      <div className="h-px bg-brand-gold opacity-30" />

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-brand-beige shadow-xl animate-slide-down max-h-screen overflow-y-auto">
          <div className="px-6 py-4 space-y-1">
            {/* Search */}
            <form onSubmit={handleSearch} className="flex items-center border border-brand-beige mb-4">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="flex-1 px-3 py-2 text-sm focus:outline-none"
              />
              <button type="submit" className="px-3 py-2 bg-brand-brown text-brand-cream">
                <Search size={14} />
              </button>
            </form>

            <MobileNavLink to="/" label="Home" onClick={() => setMobileOpen(false)} />
            <MobileNavLink to="/new-arrivals" label="New Arrivals" onClick={() => setMobileOpen(false)} />
            
            {/* Women section */}
            <div>
              <p className="text-xs uppercase tracking-widest font-semibold text-brand-taupe mt-4 mb-2">Women</p>
              {womenCategories.map((cat) => (
                <MobileNavLink key={cat.href} to={cat.href + '?gender=women'} label={cat.name} onClick={() => setMobileOpen(false)} indent />
              ))}
            </div>

            {/* Men section */}
            <div>
              <p className="text-xs uppercase tracking-widest font-semibold text-brand-taupe mt-4 mb-2">Men</p>
              {menCategories.map((cat) => (
                <MobileNavLink key={cat.href} to={cat.href + '?gender=men'} label={cat.name} onClick={() => setMobileOpen(false)} indent />
              ))}
            </div>

            {/* Collections */}
            <div>
              <p className="text-xs uppercase tracking-widest font-semibold text-brand-taupe mt-4 mb-2">Collections</p>
              {collections.map((col) => (
                <MobileNavLink key={col.href} to={col.href} label={col.name} onClick={() => setMobileOpen(false)} indent />
              ))}
            </div>

            <div className="pt-2 border-t border-brand-beige mt-4">
              <MobileNavLink to="/best-sellers" label="Best Sellers" onClick={() => setMobileOpen(false)} />
              <MobileNavLink to="/sale" label="Sale 🔥" onClick={() => setMobileOpen(false)} />
              <MobileNavLink to={isAuthenticated ? '/account' : '/login'} label={isAuthenticated ? `My Account (${user?.name})` : 'Login / Register'} onClick={() => setMobileOpen(false)} />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function MobileNavLink({ to, label, onClick, indent = false }: {
  to: string; label: string; onClick: () => void; indent?: boolean;
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`block py-2.5 text-sm text-brand-brown hover:text-brand-gold transition-colors ${indent ? 'pl-4 text-brand-brown/80' : 'font-medium'}`}
    >
      {label}
    </Link>
  );
}
