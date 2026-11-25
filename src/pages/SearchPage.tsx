import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, X, TrendingUp } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/product/ProductCard';

const popularSearches = [
  'Co-ord Set',
  'Oversized Tee',
  'Linen Shirt',
  'Kurti',
  'Cargo Trousers',
  'Bomber Jacket',
  'Skinny Jeans',
  'Wrap Dress',
];

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams(query.trim() ? { q: query.trim() } : {});
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const terms = q.split(/\s+/);
    return products.filter((p) => {
      const haystack = `${p.name} ${p.category} ${p.gender} ${p.description} ${p.tags.join(' ')} ${p.colors.join(' ')}`.toLowerCase();
      return terms.every((t) => haystack.includes(t));
    });
  }, [query]);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || q.length < 2) return [];
    const matches = new Set<string>();
    products.forEach((p) => {
      if (p.name.toLowerCase().includes(q)) matches.add(p.name);
      if (p.category.toLowerCase().includes(q)) matches.add(p.category);
    });
    return Array.from(matches).slice(0, 5);
  }, [query]);

  return (
    <div className="bg-brand-ivory min-h-screen">
      <div className="bg-white border-b border-brand-beige py-3 px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto flex items-center gap-2 text-sm">
          <Link to="/" className="breadcrumb-item">Home</Link>
          <span className="text-brand-beige">/</span>
          <span className="text-brand-brown font-medium">Search</span>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 py-10">
        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-10">
          <h1 className="font-serif text-3xl font-bold text-brand-brown text-center mb-6">
            Search Urban Dhaagaa
          </h1>
          <form onSubmit={handleSearchSubmit} className="relative flex items-center border border-brand-gold bg-white">
            <Search size={18} className="ml-4 text-brand-taupe flex-shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearchParams(e.target.value.trim() ? { q: e.target.value } : {});
              }}
              placeholder="Search by product name, category, style or keyword..."
              className="flex-1 px-4 py-3.5 text-sm text-brand-brown placeholder-brand-taupe focus:outline-none"
              autoFocus
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSearchParams({});
                }}
                className="p-2 text-brand-taupe hover:text-brand-brown"
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
            <button type="submit" className="btn-primary py-3.5 px-6">
              Search
            </button>
          </form>

          {/* Live Suggestions */}
          {suggestions.length > 0 && (
            <div className="mt-2 bg-white border border-brand-beige p-3 flex flex-wrap gap-2 items-center">
              <span className="text-xs text-brand-taupe uppercase tracking-wider mr-1">Suggestions:</span>
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setQuery(s);
                    setSearchParams({ q: s });
                  }}
                  className="text-xs px-3 py-1 bg-brand-cream text-brand-brown hover:bg-brand-gold hover:text-white transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Popular Searches */}
          {!query.trim() && (
            <div className="mt-6">
              <p className="text-xs uppercase tracking-widest text-brand-taupe mb-3 flex items-center gap-1.5">
                <TrendingUp size={14} className="text-brand-gold" /> Popular Searches
              </p>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => {
                      setQuery(term);
                      setSearchParams({ q: term });
                    }}
                    className="px-4 py-2 bg-white border border-brand-beige text-sm text-brand-brown hover:border-brand-gold hover:text-brand-gold transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        {query.trim() && (
          <div>
            <p className="text-sm text-brand-taupe mb-6">
              Showing <span className="font-semibold text-brand-brown">{results.length}</span>{' '}
              {results.length === 1 ? 'result' : 'results'} for &ldquo;{query.trim()}&rdquo;
            </p>

            {results.length === 0 ? (
              <div className="bg-white border border-brand-beige p-12 text-center max-w-xl mx-auto">
                <Search size={48} className="text-brand-beige mx-auto mb-4" />
                <h2 className="font-serif text-2xl font-bold text-brand-brown mb-2">
                  No matching styles found
                </h2>
                <p className="text-brand-taupe text-sm mb-6">
                  Try searching with different keywords or explore our curated collections.
                </p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <Link to="/new-arrivals" className="btn-primary">New Arrivals</Link>
                  <Link to="/women" className="btn-outline">Shop Women</Link>
                  <Link to="/men" className="btn-outline">Shop Men</Link>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {results.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
