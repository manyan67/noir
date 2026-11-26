import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name';

const CATEGORIES = [
  { value: 'all', label: 'All Models' },
  { value: 'sunglasses', label: 'Sunglasses' },
  { value: 'optical', label: 'Optical' },
] as const;

const GENDERS = [
  { value: 'men', label: 'Men' },
  { value: 'women', label: 'Women' },
  { value: 'unisex', label: 'Unisex' },
] as const;

const SHAPES = [
  { value: 'round', label: 'Round' },
  { value: 'square', label: 'Square' },
  { value: 'cat-eye', label: 'Cat Eye' },
  { value: 'aviator', label: 'Aviator' },
  { value: 'geometric', label: 'Geometric' },
] as const;

const PRICE_RANGES = [
  { value: 'all', label: 'All Prices' },
  { value: 'under-300', label: 'Under $300' },
  { value: '300-399', label: '$300 - $399' },
  { value: '400+', label: '$400+' },
] as const;

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchInput, setSearchInput] = useState('');
  const [sort, setSort] = useState<SortOption>('featured');
  const [category, setCategory] = useState<string>(
    (searchParams.get('category') as string) || 'all'
  );
  const [gender, setGender] = useState<string>('all');
  const [shape, setShape] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<string>('all');

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (category !== 'all') {
      filtered = filtered.filter((p) => p.category === category);
    }
    if (gender !== 'all') {
      filtered = filtered.filter((p) => p.category === gender || p.category === gender);
    }
    if (shape !== 'all') {
      filtered = filtered.filter((p) => p.category === shape);
    }
    if (priceRange !== 'all') {
      if (priceRange === 'under-300') filtered = filtered.filter((p) => p.price < 300);
      else if (priceRange === '300-399') filtered = filtered.filter((p) => p.price >= 300 && p.price <= 399);
      else if (priceRange === '400+') filtered = filtered.filter((p) => p.price >= 400);
    }

    const sorted = [...filtered];
    switch (sort) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    return filtered;
  }, [category, gender, shape, priceRange, sort]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setSearchParams({ q: searchInput.trim() });
    }
  };

  const clearFilters = () => {
    setCategory('all');
    setGender('all');
    setShape('all');
    setPriceRange('all');
    setSearchInput('');
    setSearchParams({});
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-medium text-[#E8E8E5] mb-2">THE CATALOG</h1>
      <p className="text-sm text-[#A1A4A8] mb-8">Explore our premium eyewear collection.</p>

      {/* Filter Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Filters */}
        <aside className="lg:col-span-1 bg-[#191C20] rounded-lg p-6 border border-[#25282D] h-fit">
          <h2 className="text-sm font-medium text-[#E8E8E5] mb-4">Filters</h2>

          <div className="space-y-6">
            {/* Category */}
            <div>
              <h3 className="text-xs uppercase tracking-wider text-[#85898E] mb-3">Category</h3>
              <div className="space-y-2">
                {CATEGORIES.map((cat) => (
                  <label key={cat.value} className="flex items-center">
                    <input
                      type="radio"
                      name="category"
                      value={cat.value}
                      checked={category === cat.value}
                      onChange={(e) => setCategory(e.target.value)}
                      className="mr-2 accent-[#D4A853]"
                    />
                    <span className="text-sm text-[#A1A4A8]">{cat.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Gender */}
            <div>
              <h3 className="text-xs uppercase tracking-wider text-[#85898E] mb-3">Gender</h3>
              <div className="space-y-2">
                {GENDERS.map((g) => (
                  <label key={g.value} className="flex items-center">
                    <input
                      type="radio"
                      name="gender"
                      value={g.value}
                      checked={gender === g.value}
                      onChange={(e) => setGender(e.target.value)}
                      className="mr-2 accent-[#D4A853]"
                    />
                    <span className="text-sm text-[#A1A4A8]">{g.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Shape */}
            <div>
              <h3 className="text-xs uppercase tracking-wider text-[#85898E] mb-3">Frame Shape</h3>
              <div className="space-y-2">
                {SHAPES.map((s) => (
                  <label key={s.value} className="flex items-center">
                    <input
                      type="radio"
                      name="shape"
                      value={s.value}
                      checked={shape === s.value}
                      onChange={(e) => setShape(e.target.value)}
                      className="mr-2 accent-[#D4A853]"
                    />
                    <span className="text-sm text-[#A1A4A8]">{s.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price */}
            <div>
              <h3 className="text-xs uppercase tracking-wider text-[#85898E] mb-3">Price</h3>
              <div className="space-y-2">
                {PRICE_RANGES.map((pr) => (
                  <label key={pr.value} className="flex items-center">
                    <input
                      type="radio"
                      name="price"
                      value={pr.value}
                      checked={priceRange === pr.value}
                      onChange={(e) => setPriceRange(e.target.value)}
                      className="mr-2 accent-[#D4A853]"
                    />
                    <span className="text-sm text-[#A1A4A8]">{pr.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <button onClick={clearFilters} className="btn-secondary w-full text-sm">
              Clear Filters
            </button>
          </div>
        </aside>

        {/* Products Grid */}
        <div className="lg:col-span-2">
          {/* Toolbar: Search, Sort */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
            <form onSubmit={handleSearch} className="flex-1 max-w-md">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-[#191C20] border border-[#25282D] rounded-lg px-4 py-2 text-[#E8E8E5] placeholder-[#85898E] focus:outline-none focus:border-[#D4A853]"
              />
            </form>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="bg-[#191C20] border border-[#25282D] rounded-lg px-4 py-2 text-[#E8E8E5] focus:outline-none focus:border-[#D4A853]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>

          {/* Results */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-[#85898E] mb-4">No products found. Adjust your filters.</p>
              <button onClick={clearFilters} className="btn-secondary">
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
