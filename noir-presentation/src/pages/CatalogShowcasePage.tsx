import { Link } from 'react-router-dom'
import { ArrowRight, Filter, Search, SlidersHorizontal } from 'lucide-react'

export function CatalogShowcasePage() {
  return (
    <div className="min-h-screen bg-[#090A0C]">
      <section className="section pt-32">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16 reveal">
            <span className="inline-block text-xs tracking-widest text-[#D4A853] uppercase mb-4">Catalog</span>
            <h2 className="font-serif text-5xl md:text-7xl font-light text-[#E8E8E5] leading-tight">
              PRODUCT CATALOG
            </h2>
            <p className="text-lg text-[#A1A4A8] mt-6">
              Advanced filtering, real-time search, and intelligent sorting — all functional.
            </p>
          </div>

          {/* Desktop View */}
          <div className="reveal mb-20">
            <div className="bg-[#191C20] rounded-2xl p-4 border border-[#25282D] shadow-2xl">
              <div className="flex gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-[#5B5B5B]" />
                <div className="w-3 h-3 rounded-full bg-[#5B5B5B]" />
                <div className="w-3 h-3 rounded-full bg-[#5B5B5B]" />
              </div>
              <div className="bg-[#090A0C] rounded-lg p-8 min-h-[500px]">
                {/* Catalog Mockup */}
                <div className="flex flex-col lg:flex-row gap-8">
                  {/* Filter Sidebar */}
                  <div className="w-full lg:w-64 bg-[#191C20] rounded-lg p-6 border border-[#25282D]">
                    <div className="flex items-center gap-2 mb-6">
                      <Filter size={18} className="text-[#D4A853]" />
                      <h3 className="font-medium text-[#E8E8E5]">Filters</h3>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h4 className="text-xs uppercase tracking-wider text-[#85898E] mb-3">Category</h4>
                        <div className="space-y-2">
                          {['All Models', 'Sunglasses', 'Optical'].map((cat) => (
                            <label key={cat} className="flex items-center">
                              <input type="radio" name="cat" className="mr-2 accent-[#D4A853]" />
                              <span className="text-sm text-[#A1A4A8]">{cat}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-xs uppercase tracking-wider text-[#85898E] mb-3">Gender</h4>
                        <div className="space-y-2">
                          {['Men', 'Women', 'Unisex'].map((g) => (
                            <label key={g} className="flex items-center">
                              <input type="radio" name="gender" className="mr-2 accent-[#D4A853]" />
                              <span className="text-sm text-[#A1A4A8]">{g}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-xs uppercase tracking-wider text-[#85898E] mb-3">Price</h4>
                        <div className="space-y-2">
                          {['All Prices', 'Under $300', '$300-$399', '$400+'].map((pr) => (
                            <label key={pr} className="flex items-center">
                              <input type="radio" name="price" className="mr-2 accent-[#D4A853]" />
                              <span className="text-sm text-[#A1A4A8]">{pr}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <button className="w-full py-2 text-sm border border-[#85898E] rounded text-[#85898E] hover:border-[#D4A853] hover:text-[#D4A853] transition-colors">
                        Clear Filters
                      </button>
                    </div>
                  </div>

                  {/* Products Grid */}
                  <div className="flex-1">
                    {/* Toolbar */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-6">
                      <div className="flex-1 relative">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#85898E]" />
                        <input
                          type="text"
                          placeholder="Search products..."
                          className="w-full bg-[#191C20] border border-[#25282D] rounded-lg pl-9 pr-4 py-2 text-sm text-[#E8E8E5] placeholder-[#85898E] focus:outline-none focus:border-[#D4A853]"
                        />
                      </div>
                      <select className="bg-[#191C20] border border-[#25282D] rounded-lg px-4 py-2 text-sm text-[#E8E8E5] focus:outline-none focus:border-[#D4A853]">
                        <option>Sort: Featured</option>
                        <option>Price: Low to High</option>
                        <option>Price: High to Low</option>
                        <option>Name: A-Z</option>
                      </select>
                    </div>

                    {/* Product Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="bg-[#191C20] rounded-lg overflow-hidden border border-[#25282D]">
                          <div className="aspect-square bg-[#25282D] flex items-center justify-center">
                            <div className="w-8 h-8 rounded-full bg-[#85898E]/20" />
                          </div>
                          <div className="p-3">
                            <h4 className="text-sm font-medium text-[#E8E8E5] truncate">NOIR {['ONE', 'CLASSIC', 'EDGE', 'STUDIO', 'VISION', 'FRAME'][i-1]}</h4>
                            <p className="text-xs text-[#85898E]">${[320, 280, 350, 420, 380, 310][i-1]}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features List */}
          <div className="max-w-4xl mx-auto">
            <div className="reveal bg-[#191C20] rounded-xl p-8 border border-[#25282D]">
              <h3 className="font-serif text-2xl text-[#E8E8E5] mb-6 flex items-center gap-3">
                <SlidersHorizontal className="text-[#D4A853]" size={24} />
                Functional Features
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  'Category filtering (Sunglasses, Optical, Unisex)',
                  'Gender filtering (Men, Women, Unisex)',
                  'Price range filtering (4 tiers)',
                  'Real-time product search',
                  'Sorting: Featured, Price ASC/DESC, Name A-Z',
                  'Product availability indicators',
                  'Empty state with reset option',
                  'Clear filters button',
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-[#25282D] rounded-lg">
                    <div className="w-2 h-2 bg-[#D4A853] rounded-full flex-shrink-0" />
                    <span className="text-sm text-[#A1A4A8]">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-[#25282D]">
        <div className="container mx-auto px-6 flex justify-center gap-4">
          <Link to="/product" className="btn-primary">
            Next: Product Page <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>
      </section>
    </div>
  )
}