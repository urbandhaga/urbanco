import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const announcements = [
  'WELCOME TO URBAN DHAAGAA — FASHION THAT DEFINES YOU',
  '🎉 USE CODE URBAN10 FOR 10% OFF YOUR FIRST ORDER',
  'FREE SHIPPING ON ORDERS ABOVE ₹999',
  'DISCOVER YOUR STYLE — NEW ARRIVALS EVERY WEEK',
  'USE CODE DHAAGAA20 FOR 20% OFF ON ORDERS ABOVE ₹1999',
];

export default function AnnouncementBar() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % announcements.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + announcements.length) % announcements.length);
  const next = () => setCurrent((c) => (c + 1) % announcements.length);

  return (
    <div className="announcement-bar py-2 px-4 text-center text-xs tracking-widest uppercase relative">
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 hover:text-brand-cream/70 transition-colors"
        aria-label="Previous announcement"
      >
        <ChevronLeft size={14} />
      </button>
      <span className="inline-block animate-fade-in">{announcements[current]}</span>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 hover:text-brand-cream/70 transition-colors"
        aria-label="Next announcement"
      >
        <ChevronRight size={14} />
      </button>
    </div>
  );
}
