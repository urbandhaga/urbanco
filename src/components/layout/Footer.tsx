import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success('Thank you for subscribing! Welcome to the Urban Dhaagaa community.');
      setEmail('');
    }
  };

  return (
    <footer className="bg-brand-brown text-brand-cream">
      {/* Newsletter strip */}
      <div className="bg-brand-gold/20 border-y border-brand-gold/30 py-8">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-2xl font-bold text-brand-cream">JOIN THE COMMUNITY</h3>
            <p className="text-brand-champagne text-sm mt-1">Be the first to know about new arrivals and exclusive offers</p>
          </div>
          <form onSubmit={handleSubscribe} className="flex w-full md:w-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              required
              className="flex-1 md:w-72 px-4 py-3 text-sm bg-white/10 border border-brand-champagne/50 text-brand-cream placeholder-brand-champagne/60 focus:outline-none focus:border-brand-gold"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-brand-gold text-white text-sm font-semibold uppercase tracking-widest hover:bg-brand-champagne transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block bg-brand-ivory px-4 py-2.5 mb-4">
              <img
                src="/urban-dhaaga-logo.png"
                alt="Urban Dhaagaa"
                className="h-16 w-auto object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </Link>
            <p className="text-brand-beige text-sm leading-relaxed mb-6">
              Urban Dhaagaa is a premium Indian fashion brand crafting contemporary clothing that blends modern design with Indian sensibility. Every thread tells a story.
            </p>
            <div className="flex space-x-4">
              <SocialIcon href="https://instagram.com" Icon={Instagram} label="Instagram" />
              <SocialIcon href="https://facebook.com" Icon={Facebook} label="Facebook" />
              <SocialIcon href="https://twitter.com" Icon={Twitter} label="Twitter" />
              <SocialIcon href="https://youtube.com" Icon={Youtube} label="YouTube" />
            </div>
            <div className="mt-6 space-y-2">
              <div className="flex items-center gap-2 text-brand-beige text-sm">
                <Mail size={14} className="text-brand-gold" />
                <span>hello@urbandhaagaa.com</span>
              </div>
              <div className="flex items-center gap-2 text-brand-beige text-sm">
                <Phone size={14} className="text-brand-gold" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2 text-brand-beige text-sm">
                <MapPin size={14} className="text-brand-gold" />
                <span>Mumbai, Maharashtra, India</span>
              </div>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-serif text-lg font-bold text-brand-gold mb-5 uppercase tracking-wider">Shop</h4>
            <ul className="space-y-3">
              {[
                { label: 'Women', href: '/women' },
                { label: 'Men', href: '/men' },
                { label: 'New Arrivals', href: '/new-arrivals' },
                { label: 'Best Sellers', href: '/best-sellers' },
                { label: 'Collections', href: '/collections/everyday-edit' },
                { label: 'Sale', href: '/sale' },
              ].map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-brand-beige hover:text-brand-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-serif text-lg font-bold text-brand-gold mb-5 uppercase tracking-wider">Support</h4>
            <ul className="space-y-3">
              {[
                { label: 'Contact Us', href: '/contact' },
                { label: 'FAQs', href: '/faqs' },
                { label: 'Track Order', href: '/track-order' },
                { label: 'Shipping Policy', href: '/shipping-policy' },
                { label: 'Return Policy', href: '/return-policy' },
                { label: 'Exchange Policy', href: '/exchange-policy' },
              ].map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-brand-beige hover:text-brand-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="font-serif text-lg font-bold text-brand-gold mb-5 uppercase tracking-wider">Company</h4>
            <ul className="space-y-3">
              {[
                { label: 'About Us', href: '/about' },
                { label: 'Privacy Policy', href: '/privacy-policy' },
                { label: 'Terms & Conditions', href: '/terms-conditions' },
              ].map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-brand-beige hover:text-brand-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Payment methods */}
            <div className="mt-8">
              <p className="text-xs uppercase tracking-widest text-brand-taupe mb-3">We Accept</p>
              <div className="flex flex-wrap gap-2">
                {['UPI', 'Visa', 'Mastercard', 'RuPay', 'COD'].map((method) => (
                  <span key={method} className="px-2 py-1 bg-white/10 border border-white/20 text-xs text-brand-beige rounded">
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-brand-gold/20 py-6 px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-brand-taupe">
            © {new Date().getFullYear()} Urban Dhaagaa — All Rights Reserved
          </p>
          <p className="text-xs text-brand-taupe">
            Crafted with ❤️ in India
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ href, Icon, label }: { href: string; Icon: React.ElementType; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-9 h-9 border border-brand-gold/40 flex items-center justify-center text-brand-beige hover:bg-brand-gold hover:text-white hover:border-brand-gold transition-all duration-200"
    >
      <Icon size={16} />
    </a>
  );
}
