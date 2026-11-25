import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Star, Shield, Truck, RefreshCw, Headphones } from 'lucide-react';
import { products, categories } from '../data/products';
import ProductCard from '../components/product/ProductCard';

// Hero slides
const heroSlides = [
  {
    id: 1,
    headline: 'FASHION THAT DEFINES YOU.',
    subheading: 'Every thread tells a story. Every outfit makes a statement.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80',
    cta1: { label: 'SHOP WOMEN', href: '/women' },
    cta2: { label: 'SHOP MEN', href: '/men' },
  },
  {
    id: 2,
    headline: 'THE STYLE EDIT.',
    subheading: 'Curated styles for every version of you. Discover what\'s new.',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80',
    cta1: { label: 'NEW ARRIVALS', href: '/new-arrivals' },
    cta2: { label: 'EXPLORE ALL', href: '/collections/everyday-edit' },
  },
  {
    id: 3,
    headline: 'URBAN STREET STYLE.',
    subheading: 'Bold. Contemporary. Distinctly Indian.',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600&q=80',
    cta1: { label: 'SHOP NOW', href: '/collections/urban-street' },
    cta2: { label: 'BEST SELLERS', href: '/best-sellers' },
  },
];

// Instagram gallery images
const instagramImages = [
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80',
  'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&q=80',
  'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80',
  'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&q=80',
  'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400&q=80',
  'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=80',
];

const whyUsFeatures = [
  {
    Icon: Star,
    title: 'Quality Fashion',
    desc: 'Premium fabrics and expert craftsmanship in every piece we create.',
  },
  {
    Icon: Shield,
    title: 'Modern Designs',
    desc: 'Contemporary styles that blend Indian heritage with global trends.',
  },
  {
    Icon: Truck,
    title: 'Easy Shopping',
    desc: 'Seamless online experience with secure payments and easy navigation.',
  },
  {
    Icon: Headphones,
    title: 'Customer Support',
    desc: 'Dedicated support team ready to help you with any queries.',
  },
];

const campaigns = [
  {
    title: 'THE EVERYDAY EDIT',
    subtitle: 'Effortless style for every day',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=800&q=80',
    href: '/collections/everyday-edit',
    position: 'left',
  },
  {
    title: 'URBAN STREET STYLE',
    subtitle: 'Bold looks for the modern city',
    image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&q=80',
    href: '/collections/urban-street',
    position: 'center',
  },
  {
    title: 'THE CLASSIC COLLECTION',
    subtitle: 'Timeless pieces that never go out of style',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&q=80',
    href: '/collections/classic',
    position: 'right',
  },
];

export default function HomePage() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 8);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 8);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((i) => (i + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => setHeroIndex((i) => (i - 1 + heroSlides.length) % heroSlides.length);
  const nextSlide = () => setHeroIndex((i) => (i + 1) % heroSlides.length);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      import('react-hot-toast').then(({ default: toast }) => {
        toast.success('Welcome to Urban Dhaagaa! 🎉');
      });
      setNewsletterEmail('');
    }
  };

  const currentSlide = heroSlides[heroIndex];

  return (
    <div className="animate-fade-in">
      {/* ========== SECTION A: HERO BANNER ========== */}
      <section className="relative h-[70vh] md:h-[85vh] overflow-hidden">
        {heroSlides.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              idx === heroIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.headline}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
            <div className="hero-gradient absolute inset-0" />
          </div>
        ))}

        {/* Hero Content */}
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-screen-2xl mx-auto px-6 md:px-12 w-full">
            <div className="max-w-2xl animate-slide-up" key={heroIndex}>
              <p className="text-brand-gold text-xs tracking-widest uppercase mb-4 font-medium">
                Urban Dhaagaa — Clothing Co.
              </p>
              <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4">
                {currentSlide.headline}
              </h1>
              <p className="text-brand-beige text-lg md:text-xl mb-8 leading-relaxed">
                {currentSlide.subheading}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to={currentSlide.cta1.href} className="btn-gold">
                  {currentSlide.cta1.label}
                </Link>
                <Link to={currentSlide.cta2.href} className="border border-white text-white px-6 py-3 text-sm font-semibold uppercase tracking-widest hover:bg-white hover:text-brand-brown transition-all duration-300">
                  {currentSlide.cta2.label}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/20 hover:bg-white/40 backdrop-blur-sm flex items-center justify-center text-white transition-all"
          aria-label="Previous slide"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/20 hover:bg-white/40 backdrop-blur-sm flex items-center justify-center text-white transition-all"
          aria-label="Next slide"
        >
          <ChevronRight size={20} />
        </button>

        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroIndex(i)}
              className={`w-2 h-2 rounded-full transition-all ${
                i === heroIndex ? 'bg-brand-gold w-6' : 'bg-white/50'
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ========== SECTION B: SHOP BY CATEGORY ========== */}
      <section className="py-16 bg-brand-cream">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
          <div className="text-center mb-10">
            <h2 className="section-title">SHOP BY CATEGORY</h2>
            <div className="gold-divider w-24 mx-auto" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={cat.gender ? `/${cat.gender}` : `/new-arrivals`}
                className="group relative overflow-hidden aspect-square"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=70';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3 text-center">
                  <p className="font-serif text-brand-cream font-bold text-sm md:text-base">
                    {cat.name}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========== SECTION C: NEW ARRIVALS ========== */}
      <section className="py-16 bg-brand-ivory">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="section-subtitle">Fresh Drops</p>
              <h2 className="section-title">NEW ARRIVALS</h2>
            </div>
            <Link to="/new-arrivals" className="flex items-center gap-2 text-sm text-brand-gold font-semibold hover:gap-3 transition-all">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          <div className="gold-divider" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 mt-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ========== SECTION D: THE STYLE EDIT ========== */}
      <section className="py-16 bg-brand-brown text-brand-cream">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
          <div className="text-center mb-10">
            <p className="text-brand-gold text-xs tracking-widest uppercase mb-2">Editorial</p>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-brand-cream">THE STYLE EDIT</h2>
            <p className="text-brand-beige mt-4 text-lg">Curated styles for every version of you.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 relative overflow-hidden group h-80 md:h-96">
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=80"
                alt="Style Edit"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="font-serif text-2xl font-bold text-white">Women's Fashion</p>
                <Link to="/women" className="mt-2 inline-flex items-center gap-2 text-brand-gold text-sm font-semibold hover:gap-3 transition-all">
                  Explore <ArrowRight size={14} />
                </Link>
              </div>
            </div>
            <div className="relative overflow-hidden group h-80 md:h-96">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
                alt="Men Style"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="font-serif text-2xl font-bold text-white">Men's Fashion</p>
                <Link to="/men" className="mt-2 inline-flex items-center gap-2 text-brand-gold text-sm font-semibold hover:gap-3 transition-all">
                  Explore <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== SECTION E: BEST SELLERS ========== */}
      <section className="py-16 bg-brand-cream">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="section-subtitle">Customer Favourites</p>
              <h2 className="section-title">BEST SELLERS</h2>
            </div>
            <Link to="/best-sellers" className="flex items-center gap-2 text-sm text-brand-gold font-semibold hover:gap-3 transition-all">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          <div className="gold-divider" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 mt-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ========== SECTION F: COLLECTION CAMPAIGNS ========== */}
      <section className="py-16 bg-brand-ivory">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
          <div className="text-center mb-10">
            <h2 className="section-title">OUR COLLECTIONS</h2>
            <div className="gold-divider w-24 mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {campaigns.map((campaign) => (
              <Link
                key={campaign.href}
                to={campaign.href}
                className="group relative overflow-hidden h-96"
              >
                <img
                  src={campaign.image}
                  alt={campaign.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&q=70';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/80 via-brand-brown/20 to-transparent group-hover:from-brand-brown/90 transition-all duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-brand-gold text-xs tracking-widest uppercase mb-2 font-semibold">Collection</p>
                  <h3 className="font-serif text-2xl font-bold text-white mb-2">{campaign.title}</h3>
                  <p className="text-brand-beige text-sm mb-4">{campaign.subtitle}</p>
                  <span className="inline-flex items-center gap-2 text-brand-gold text-sm font-semibold">
                    Shop Now <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========== SECTION G: BRAND PROMOTION ========== */}
      <section className="relative py-24 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80"
          alt="Brand"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-brand-brown/80" />
        <div className="relative z-10 text-center max-w-3xl mx-auto px-6">
          <p className="text-brand-gold text-xs tracking-widest uppercase mb-4">Urban Dhaagaa</p>
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-white mb-6">
            WEAR YOUR STORY.
          </h2>
          <p className="text-brand-beige text-lg md:text-xl mb-10 leading-relaxed">
            Style, comfort and confidence — woven together.
          </p>
          <Link to="/collections/everyday-edit" className="btn-gold inline-block text-base px-10 py-4">
            EXPLORE NOW
          </Link>
        </div>
      </section>

      {/* ========== SECTION H: WHY URBAN DHAAGAA ========== */}
      <section className="py-16 bg-brand-cream">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <h2 className="section-title">WHY URBAN DHAAGAA?</h2>
            <div className="gold-divider w-24 mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyUsFeatures.map(({ Icon, title, desc }) => (
              <div key={title} className="text-center group">
                <div className="w-16 h-16 mx-auto mb-4 border-2 border-brand-gold flex items-center justify-center group-hover:bg-brand-gold transition-colors duration-300">
                  <Icon size={28} className="text-brand-gold group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-serif text-lg font-bold text-brand-brown mb-2">{title}</h3>
                <p className="text-brand-taupe text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== SECTION I: INSTAGRAM GALLERY ========== */}
      <section className="py-16 bg-brand-ivory">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
          <div className="text-center mb-10">
            <p className="section-subtitle">Social Media</p>
            <h2 className="section-title">FOLLOW THE THREAD.</h2>
            <p className="text-brand-taupe mt-3">
              Follow us on Instagram{' '}
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-brand-gold hover:underline">
                @urbandhaagaa
              </a>
            </p>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {instagramImages.map((img, i) => (
              <a
                key={i}
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="relative overflow-hidden aspect-square group"
              >
                <img
                  src={img}
                  alt={`Instagram ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-brand-gold/0 group-hover:bg-brand-gold/20 transition-colors duration-300 flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-sm font-semibold">
                    View
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ========== SECTION J: NEWSLETTER ========== */}
      <section className="py-20 bg-brand-brown text-brand-cream">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <p className="text-brand-gold text-xs tracking-widest uppercase mb-4">Stay Connected</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            JOIN THE URBAN DHAAGAA COMMUNITY.
          </h2>
          <p className="text-brand-beige mb-8 leading-relaxed">
            Be the first to discover new arrivals, exclusive collections and exciting updates.
          </p>
          <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Your email address"
              required
              className="flex-1 px-4 py-3 text-sm bg-white/10 border border-brand-champagne/50 text-brand-cream placeholder-brand-champagne/60 focus:outline-none focus:border-brand-gold"
            />
            <button type="submit" className="btn-gold whitespace-nowrap">
              SUBSCRIBE
            </button>
          </form>
          <p className="text-brand-taupe text-xs mt-4">
            No spam, unsubscribe anytime.
          </p>
        </div>
      </section>
    </div>
  );
}
