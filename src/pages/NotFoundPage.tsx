import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="min-h-[70vh] bg-brand-ivory flex items-center justify-center px-6 py-16">
      <div className="text-center max-w-md">
        <p className="text-brand-gold text-xs uppercase tracking-widest font-semibold mb-2">404 Error</p>
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-brand-brown mb-4">Page Not Found</h1>
        <p className="text-brand-taupe text-sm mb-8">
          The page you are looking for might have been moved or no longer exists.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link to="/" className="btn-primary">Back to Home</Link>
          <Link to="/new-arrivals" className="btn-outline">New Arrivals</Link>
        </div>
      </div>
    </div>
  );
}
