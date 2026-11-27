import { useState, useMemo, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { SlidersHorizontal, ChevronDown, X, Grid2X2, LayoutList } from 'lucide-react';
import { products } from '../data/products';
import { Product } from '../types';
import ProductCard from '../components/product/ProductCard';

interface ProductListingPageProps {
  gender?: 'men' | 'women';
  filter?: 'new' | 'best' | 'sale';
}

const sortOptions = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'newest', label: 'Newest First' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'discount', label: 'Highest Discount' },
  { value: 'best-selling', label: 'Best Selling' },
];

const allSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '24', '26', '28', '30', '32', '34', '36', '38'];
const allColors = ['Black', 'White', 'Navy', 'Blue', 'Brown', 'Green', 'Pink', 'Red', 'Olive', 'Beige', 'Grey'];
const allCategories = [...new Set(products.map((p) => p.category))];

export default function ProductListingPage({ gender, filter }: ProductListingPageProps) {
  const { slug, category } = useParams();
  const [searchParams] = useSearchParams();
  const genderParam = searchParams.get('gender') as 'men' | 'women' | null;
  const effectiveGender = gender || genderParam || null;

  const [filtersOpen, setFiltersOpen] = useState(false);
  const [gridView, setGridView] = useState<2 | 4>(4);
  const [sortBy, setSortBy] = useState('recommended');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [minDiscount, setMinDiscount] = useState(0);

  useEffect(() => {
    setSelectedCategories([]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setPriceRange([0, 10000]);
    setMinDiscount(0);
  }, [effectiveGender, filter, slug, category]);

  // Page title/description based on context
  const pageInfo = useMemo(() => {
    if (filter === 'new') return { title: 'New Arrivals', desc: 'Freshest styles just landed in our collection' };
    if (filter === 'best') return { title: 'Best Sellers', desc: 'Our customers\' most loved styles' };
    if (filter === 'sale') return { title: 'Sale', desc: 'Great styles at incredible prices' };
    if (effectiveGender === 'women') return { title: 'Women', desc: 'Discover the latest women\'s fashion at Urban Dhaagaa' };
    if (effectiveGender === 'men') return { title: 'Men', desc: 'Shop the best in men\'s contemporary fashion' };
    if (slug) {
      const names: Record<string, string> = {
        'everyday-edit': 'The Everyday Edit',
        'urban-street': 'Urban Street Style',
        'classic': 'The Classic Collection',
        'summer': 'Summer Essentials',
        'basics': 'Premium Basics',
      };
      return { title: names[slug] || slug, desc: 'Curated fashion for the modern wardrobe' };
    }
    if (category) return { title: category.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()), desc: '' };
    return { title: 'All Products', desc: 'Browse our complete collection' };
  }, [filter, effectiveGender, slug, category]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by gender
    if (effectiveGender) {
      result = result.filter((p) => p.gender === effectiveGender || p.gender === 'unisex');
    }

    // Filter by special filters
    if (filter === 'new') result = result.filter((p) => p.isNewArrival);
    if (filter === 'best') result = result.filter((p) => p.isBestSeller);
    if (filter === 'sale') result = result.filter((p) => p.discount >= 30);

    // Filter by collection slug (match by tags)
    if (slug) {
      const tagMap: Record<string, string[]> = {
        'everyday-edit': ['casual', 'basics', 'everyday'],
        'urban-street': ['streetwear', 'oversized', 'graphic'],
        'classic': ['formal', 'smart', 'classic'],
        'summer': ['summer', 'linen', 'floral'],
        'basics': ['basics', 'solid'],
      };
      const tags = tagMap[slug] || [];
      if (tags.length > 0) {
        result = result.filter((p) => p.tags.some((t) => tags.includes(t)));
      }
    }

    // Filter by category
    if (selectedCategories.length > 0) {
      result = result.filter((p) =>
        selectedCategories.some((c) =>
          p.category.toLowerCase().includes(c.toLowerCase()) ||
          p.tags.some((t) => t.toLowerCase().includes(c.toLowerCase()))
        )
      );
    }

    // Filter by category param
    if (category) {
      const categorySlugMap: Record<string, string[]> = {
        tops: ['tops'],
        tshirts: ['t-shirts', 'tshirts'],
        shirts: ['shirts'],
        dresses: ['dresses'],
        jeans: ['jeans'],
        trousers: ['trousers'],
        'coord-sets': ['co-ord sets', 'coord'],
        'ethnic-wear': ['ethnic wear', 'ethnic'],
        'casual-wear': ['casual'],
        hoodies: ['hoodies'],
        sweatshirts: ['sweatshirts'],
        jackets: ['jackets'],
      };
      const terms = categorySlugMap[category.toLowerCase()] || [
        category.replace(/-/g, ' ').toLowerCase(),
      ];
      result = result.filter((p) =>
        terms.some(
          (term) =>
            p.category.toLowerCase().includes(term) ||
            p.tags.some((t) => t.toLowerCase().includes(term))
        )
      );
    }

    // Filter by sizes
    if (selectedSizes.length > 0) {
      result = result.filter((p) => p.sizes.some((s) => selectedSizes.includes(s)));
    }

    // Filter by colors
    if (selectedColors.length > 0) {
      result = result.filter((p) =>
        p.colors.some((c) => selectedColors.some((sc) => c.toLowerCase().includes(sc.toLowerCase())))
      );
    }

    // Filter by price
    result = result.filter(
      (p) => p.sellingPrice >= priceRange[0] && p.sellingPrice <= priceRange[1]
    );

    // Filter by discount
    if (minDiscount > 0) {
      result = result.filter((p) => p.discount >= minDiscount);
    }

    // Sort
    switch (sortBy) {
      case 'newest':
        result = result.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
        break;
      case 'price-low':
        result = result.sort((a, b) => a.sellingPrice - b.sellingPrice);
        break;
      case 'price-high':
        result = result.sort((a, b) => b.sellingPrice - a.sellingPrice);
        break;
      case 'discount':
        result = result.sort((a, b) => b.discount - a.discount);
        break;
      case 'best-selling':
        result = result.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
        break;
    }

    return result;
  }, [effectiveGender, filter, slug, category, selectedCategories, selectedSizes, selectedColors, priceRange, minDiscount, sortBy]);

  const toggleFilter = (arr: string[], setArr: (v: string[]) => void, val: string) => {
    setArr(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);
  };

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setPriceRange([0, 10000]);
    setMinDiscount(0);
  };

  const hasFilters = selectedCategories.length > 0 || selectedSizes.length > 0 || selectedColors.length > 0 || minDiscount > 0;

  return (
    <div className="bg-brand-ivory min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-brand-beige py-3 px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto flex items-center gap-2 text-sm">
          <Link to="/" className="breadcrumb-item">Home</Link>
          <span className="text-brand-beige">/</span>
          <span className="text-brand-brown font-medium">{pageInfo.title}</span>
        </div>
      </div>

      {/* Page header */}
      <div className="bg-brand-brown py-10 px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto text-center">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-brand-cream uppercase tracking-wide">
            {pageInfo.title}
          </h1>
          {pageInfo.desc && (
            <p className="text-brand-beige mt-2 text-sm">{pageInfo.desc}</p>
          )}
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 py-8">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="flex items-center gap-2 px-4 py-2 border border-brand-beige bg-white text-sm text-brand-brown hover:border-brand-gold transition-colors"
            >
              <SlidersHorizontal size={16} />
              Filters
              {hasFilters && (
                <span className="ml-1 w-5 h-5 bg-brand-gold text-white text-xs rounded-full flex items-center justify-center">
                  !
                </span>
              )}
            </button>
            {hasFilters && (
              <button
                onClick={clearAllFilters}
                className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700"
              >
                <X size={14} /> Clear All
              </button>
            )}
            <span className="text-sm text-brand-taupe">{filteredProducts.length} Products</span>
          </div>

          <div className="flex items-center gap-4">
            {/* Grid view toggle */}
            <div className="hidden md:flex items-center gap-2 border border-brand-beige p-1">
              <button
                onClick={() => setGridView(4)}
                className={`p-1 ${gridView === 4 ? 'text-brand-gold' : 'text-brand-taupe'}`}
              >
                <Grid2X2 size={16} />
              </button>
              <button
                onClick={() => setGridView(2)}
                className={`p-1 ${gridView === 2 ? 'text-brand-gold' : 'text-brand-taupe'}`}
              >
                <LayoutList size={16} />
              </button>
            </div>

            {/* Sort */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="select-field pr-10 text-sm py-2"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-taupe pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Filter Sidebar */}
          {filtersOpen && (
            <aside className="w-64 flex-shrink-0 bg-white border border-brand-beige p-5 h-fit sticky top-24 animate-slide-down">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-semibold text-brand-brown">Filters</h3>
                <button onClick={() => setFiltersOpen(false)} className="text-brand-taupe hover:text-brand-brown">
                  <X size={16} />
                </button>
              </div>

              {/* Category filter */}
              <FilterSection title="Category">
                {allCategories.map((cat) => (
                  <FilterCheckbox
                    key={cat}
                    label={cat}
                    checked={selectedCategories.includes(cat)}
                    onChange={() => toggleFilter(selectedCategories, setSelectedCategories, cat)}
                  />
                ))}
              </FilterSection>

              {/* Size filter */}
              <FilterSection title="Size">
                <div className="grid grid-cols-4 gap-1">
                  {allSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => toggleFilter(selectedSizes, setSelectedSizes, size)}
                      className={`py-1 text-xs border transition-colors ${
                        selectedSizes.includes(size)
                          ? 'border-brand-brown bg-brand-brown text-brand-cream'
                          : 'border-brand-beige text-brand-brown hover:border-brand-brown'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </FilterSection>

              {/* Color filter */}
              <FilterSection title="Color">
                {allColors.map((color) => (
                  <FilterCheckbox
                    key={color}
                    label={color}
                    checked={selectedColors.includes(color)}
                    onChange={() => toggleFilter(selectedColors, setSelectedColors, color)}
                  />
                ))}
              </FilterSection>

              {/* Price Range */}
              <FilterSection title="Price Range">
                <div className="space-y-3">
                  <input
                    type="range"
                    min={0}
                    max={10000}
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([0, Number(e.target.value)])}
                    className="w-full accent-brand-gold"
                  />
                  <div className="flex justify-between text-xs text-brand-taupe">
                    <span>₹0</span>
                    <span>₹{priceRange[1].toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </FilterSection>

              {/* Discount filter */}
              <FilterSection title="Min. Discount">
                {[10, 20, 30, 40, 50].map((pct) => (
                  <FilterCheckbox
                    key={pct}
                    label={`${pct}% and above`}
                    checked={minDiscount === pct}
                    onChange={() => setMinDiscount(minDiscount === pct ? 0 : pct)}
                  />
                ))}
              </FilterSection>
            </aside>
          )}

          {/* Product grid */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-24">
                <div className="text-6xl mb-4">🛍️</div>
                <h3 className="font-serif text-2xl text-brand-brown mb-2">No Products Found</h3>
                <p className="text-brand-taupe mb-6">Try adjusting your filters to see more results</p>
                <button onClick={clearAllFilters} className="btn-primary">
                  Clear Filters
                </button>
              </div>
            ) : (
              <div
                className={`grid gap-4 ${
                  gridView === 4
                    ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'
                    : 'grid-cols-2 sm:grid-cols-2 lg:grid-cols-3'
                }`}
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-b border-brand-beige pb-4 mb-4">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-sm font-semibold text-brand-brown mb-3"
      >
        {title}
        <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="space-y-2">{children}</div>}
    </div>
  );
}

function FilterCheckbox({ label, checked, onChange }: {
  label: string; checked: boolean; onChange: () => void;
}) {
  return (
    <label className="flex items-center gap-2 text-sm text-brand-brown cursor-pointer hover:text-brand-gold transition-colors">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="filter-checkbox"
      />
      {label}
    </label>
  );
}
