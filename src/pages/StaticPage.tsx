import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, Mail, Phone, MapPin, Package, Search } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { formatPrice } from '../utils/helpers';
import toast from 'react-hot-toast';

type StaticPageKey =
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'shipping'
  | 'returns'
  | 'exchange'
  | 'track'
  | 'faqs';

const faqsList = [
  {
    q: 'How do I place an order on Urban Dhaagaa?',
    a: 'Browse our collections, select your preferred size and colour, click "Add to Bag", and proceed to checkout. Follow the guided steps to enter your delivery address and payment method.',
  },
  {
    q: 'What payment methods are accepted?',
    a: 'We support UPI, Debit/Credit Cards (Visa, Mastercard, RuPay), and Cash on Delivery (COD) across eligible PIN codes in India.',
  },
  {
    q: 'How can I check my size before ordering?',
    a: 'Every product detail page includes a Size Guide with chest, waist, hip, and length measurements in inches to help you pick the right fit.',
  },
  {
    q: 'What is your return and exchange policy?',
    a: 'Unused, unwashed items with original tags intact can be returned or exchanged within 7 days of delivery.',
  },
  {
    q: 'How do I track my order?',
    a: 'Visit the Track Order page and enter your order reference ID (e.g., UDXXXXXXXX), or view your order status in My Account > My Orders.',
  },
];

export default function StaticPage({ page }: { page: StaticPageKey }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [trackId, setTrackId] = useState('');
  const [trackedResult, setTrackedResult] = useState<string | null>(null);
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const { orders } = useAuthStore();

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Thank you for reaching out! Our team will respond shortly.');
    setContactForm({ name: '', email: '', subject: '', message: '' });
  };

  const handleTrackOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = trackId.trim().toUpperCase();
    const found = orders.find((o) => o.id.toUpperCase() === cleaned);
    if (found) {
      setTrackedResult(`Order #${found.id} — Status: ${found.status.toUpperCase()} · Total: ${formatPrice(found.total)}`);
    } else {
      setTrackedResult('not-found');
    }
  };

  const titles: Record<StaticPageKey, string> = {
    about: 'About Urban Dhaagaa',
    contact: 'Contact Us',
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    shipping: 'Shipping Policy',
    returns: 'Return Policy',
    exchange: 'Exchange Policy',
    track: 'Track Your Order',
    faqs: 'Frequently Asked Questions',
  };

  return (
    <div className="bg-brand-ivory min-h-screen">
      <div className="bg-white border-b border-brand-beige py-3 px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto flex items-center gap-2 text-sm">
          <Link to="/" className="breadcrumb-item">Home</Link>
          <span className="text-brand-beige">/</span>
          <span className="text-brand-brown font-medium">{titles[page]}</span>
        </div>
      </div>

      <div className="bg-brand-brown py-12 px-6 text-center">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-brand-cream uppercase tracking-wide">
          {titles[page]}
        </h1>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {page === 'about' && (
          <div className="bg-white border border-brand-beige p-8 space-y-6 text-brand-brown leading-relaxed">
            <h2 className="font-serif text-2xl font-bold">Every Thread Tells a Story</h2>
            <p className="text-brand-taupe">
              Urban Dhaagaa is a contemporary Indian fashion and clothing brand built around refined craftsmanship, thoughtful silhouettes, and everyday comfort. Inspired by the richness of Indian textiles and modern urban styling, each piece is designed to move seamlessly from workdays to weekends.
            </p>
            <p className="text-brand-taupe">
              Our collections span women&apos;s and men&apos;s essentials — from breathable linen shirts, structured tees, and tailored trousers to statement co-ord sets and modern ethnic wear.
            </p>
            <div className="pt-4">
              <Link to="/new-arrivals" className="btn-primary inline-block">Explore New Arrivals</Link>
            </div>
          </div>
        )}

        {page === 'contact' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-brand-beige p-6 space-y-5">
              <h2 className="font-serif text-xl font-bold text-brand-brown">Get in Touch</h2>
              <div className="space-y-4 text-sm text-brand-taupe">
                <div className="flex items-start gap-3">
                  <Mail size={16} className="text-brand-gold mt-0.5" />
                  <div>
                    <p className="font-semibold text-brand-brown">Email</p>
                    <p>hello@urbandhaagaa.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone size={16} className="text-brand-gold mt-0.5" />
                  <div>
                    <p className="font-semibold text-brand-brown">Customer Support</p>
                    <p>+91 98765 43210</p>
                    <p className="text-xs">Mon–Sat, 10 AM – 7 PM IST</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin size={16} className="text-brand-gold mt-0.5" />
                  <div>
                    <p className="font-semibold text-brand-brown">Studio Address</p>
                    <p>Mumbai, Maharashtra, India</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="md:col-span-2 bg-white border border-brand-beige p-6">
              <h2 className="font-serif text-xl font-bold text-brand-brown mb-4">Send a Message</h2>
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input required placeholder="Your Name" className="input-field" value={contactForm.name} onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })} />
                  <input required type="email" placeholder="Your Email" className="input-field" value={contactForm.email} onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })} />
                </div>
                <input required placeholder="Subject" className="input-field" value={contactForm.subject} onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })} />
                <textarea required rows={4} placeholder="How can we help you?" className="input-field resize-none" value={contactForm.message} onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })} />
                <button type="submit" className="btn-primary">Send Message</button>
              </form>
            </div>
          </div>
        )}

        {page === 'track' && (
          <div className="bg-white border border-brand-beige p-8 max-w-xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <Package size={24} className="text-brand-gold" />
              <h2 className="font-serif text-2xl font-bold text-brand-brown">Track Your Order</h2>
            </div>
            <p className="text-sm text-brand-taupe mb-6">
              Enter your Urban Dhaagaa order reference ID to check the current status.
            </p>
            <form onSubmit={handleTrackOrder} className="flex gap-2">
              <input
                type="text"
                required
                value={trackId}
                onChange={(e) => setTrackId(e.target.value)}
                placeholder="e.g. UD1234ABCD"
                className="input-field uppercase"
              />
              <button type="submit" className="btn-primary flex items-center gap-2 whitespace-nowrap">
                <Search size={15} /> Track
              </button>
            </form>
            {trackedResult && (
              <div className={`mt-5 p-4 border text-sm ${trackedResult === 'not-found' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-green-50 border-green-200 text-green-800'}`}>
                {trackedResult === 'not-found'
                  ? 'No order found with that reference ID in your current session. Please verify your Order ID or check My Orders.'
                  : trackedResult}
              </div>
            )}
          </div>
        )}

        {page === 'faqs' && (
          <div className="space-y-3">
            {faqsList.map((item, idx) => (
              <div key={idx} className="bg-white border border-brand-beige">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left font-semibold text-brand-brown"
                >
                  <span>{item.q}</span>
                  {openFaq === idx ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 text-sm text-brand-taupe border-t border-brand-beige pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {(page === 'privacy' || page === 'terms' || page === 'shipping' || page === 'returns' || page === 'exchange') && (
          <div className="bg-white border border-brand-beige p-8 space-y-5 text-sm text-brand-taupe leading-relaxed">
            {page === 'shipping' && (
              <>
                <h2 className="font-serif text-xl font-bold text-brand-brown">Shipping &amp; Delivery</h2>
                <p>Orders above ₹999 qualify for free standard shipping across India. Orders below ₹999 incur a flat shipping fee of ₹99.</p>
                <p>Orders are typically dispatched within 1–2 business days, and tracking details are shared once shipped.</p>
              </>
            )}
            {page === 'returns' && (
              <>
                <h2 className="font-serif text-xl font-bold text-brand-brown">7-Day Return Policy</h2>
                <p>We offer a 7-day return window from the date of delivery for unused, unwashed garments with all original tags and packaging intact.</p>
                <p>Refunds are processed back to the original payment method or as store credit after quality inspection.</p>
              </>
            )}
            {page === 'exchange' && (
              <>
                <h2 className="font-serif text-xl font-bold text-brand-brown">Size &amp; Style Exchanges</h2>
                <p>Need a different size? You can request an exchange within 7 days of delivery, subject to stock availability.</p>
              </>
            )}
            {page === 'privacy' && (
              <>
                <h2 className="font-serif text-xl font-bold text-brand-brown">Privacy Policy</h2>
                <p>Urban Dhaagaa respects your privacy. Personal details such as your name, email, phone number, and delivery address are used solely to fulfill orders and enhance your shopping experience.</p>
                <p>We never sell your personal information to third parties.</p>
              </>
            )}
            {page === 'terms' && (
              <>
                <h2 className="font-serif text-xl font-bold text-brand-brown">Terms &amp; Conditions</h2>
                <p>All prices are listed in Indian Rupees (₹) inclusive of applicable taxes unless stated otherwise. Product availability and promotional offers are subject to change without prior notice.</p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
