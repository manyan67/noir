import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Heart, Minus, Plus, ShoppingBag } from 'lucide-react'
import { products } from '../data/products'

export function ProductPageShowcasePage() {
  const [quantity, setQuantity] = useState(1)

  const product = products[1] // NOIR CLASSIC

  if (!product) {
    return (
      <div className="min-h-screen bg-[#090A0C] flex items-center justify-center">
        <p className="text-[#85898E]">Product Not Found</p>
      </div>
    )
  }

  const relatedProducts = products.filter((p) => p.id !== product.id).slice(0, 4)

  return (
    <div className="min-h-screen bg-[#090A0C]">
      <section className="section pt-32">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16 reveal">
            <span className="inline-block text-xs tracking-widest text-[#D4A853] uppercase mb-4">Product Detail</span>
            <h2 className="font-serif text-5xl md:text-7xl font-light text-[#E8E8E5] leading-tight">
              PRODUCT PAGE
            </h2>
            <p className="text-lg text-[#A1A4A8] mt-6">
              Detailed product view with gallery, specifications, and add-to-cart functionality.
            </p>
          </div>

          {/* Product Mockup */}
          <div className="reveal mb-20">
            <div className="bg-[#191C20] rounded-2xl p-4 border border-[#25282D] shadow-2xl">
              <div className="flex gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-[#5B5B5B]" />
                <div className="w-3 h-3 rounded-full bg-[#5B5B5B]" />
                <div className="w-3 h-3 rounded-full bg-[#5B5B5B]" />
              </div>
              <div className="bg-[#090A0C] rounded-lg p-8 min-h-[600px]">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  {/* Product Images */}
                  <div>
                    <div className="aspect-square bg-[#191C20] rounded-xl overflow-hidden border border-[#25282D] mb-4 flex items-center justify-center">
                      <div className="w-24 h-24 rounded-full bg-[#25282D] flex items-center justify-center">
                        <ShoppingBag size={32} className="text-[#85898E]" />
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="aspect-square bg-[#191C20] rounded-lg overflow-hidden border border-[#25282D] opacity-60 hover:opacity-100 transition-opacity" />
                      ))}
                    </div>
                  </div>

                  {/* Product Details */}
                  <div>
                    <h1 className="font-serif text-4xl text-[#E8E8E5] mb-2">{product.name}</h1>
                    <p className="text-2xl text-[#D4A853] mb-6">${product.price}</p>
                    <p className="text-sm text-[#A1A4A8] mb-8 leading-relaxed">{product.description}</p>

                    <div className="space-y-3 mb-8">
                      <div className="flex justify-between py-2 border-b border-[#25282D]">
                        <span className="text-[#85898E] text-sm">Material</span>
                        <span className="text-[#E8E8E5] text-sm">{product.material}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-[#25282D]">
                        <span className="text-[#85898E] text-sm">Lens Type</span>
                        <span className="text-[#E8E8E5] text-sm">{product.lensType}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-[#25282D]">
                        <span className="text-[#85898E] text-sm">Color</span>
                        <span className="text-[#E8E8E5] text-sm flex items-center gap-2">
                          <div className="w-4 h-4 rounded-full" style={{ backgroundColor: product.color }} />
                          Custom
                        </span>
                      </div>
                    </div>

                    {/* Quantity */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className="flex items-center border border-[#25282D] rounded-lg">
                        <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 text-[#85898E] hover:text-[#E8E8E5]">
                          <Minus size={16} />
                        </button>
                        <span className="px-4 text-[#E8E8E5]">{quantity}</span>
                        <button onClick={() => setQuantity(quantity + 1)} className="p-2 text-[#85898E] hover:text-[#E8E8E5]">
                          <Plus size={16} />
                        </button>
                      </div>
                      <span className="text-sm text-[#D4A853]">In Stock</span>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4">
                      <button className="flex-1 py-3 bg-[#D4A853] text-[#090A0C] font-medium tracking-widest rounded hover:bg-[#D4A853]/90 transition-colors">
                        ADD TO BAG
                      </button>
                      <button className="px-6 py-3 border border-[#25282D] rounded hover:border-[#D4A853] hover:text-[#D4A853] transition-colors">
                        <Heart size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          <div className="max-w-4xl mx-auto">
            <div className="reveal bg-[#191C20] rounded-xl p-8 border border-[#25282D]">
              <h3 className="font-serif text-2xl text-[#E8E8E5] mb-6">You Might Also Like</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {relatedProducts.map((p) => (
                  <div key={p.id} className="bg-[#25282D] rounded-lg overflow-hidden border border-[#25282D]">
                    <div className="aspect-square flex items-center justify-center">
                      <ShoppingBag size={24} className="text-[#85898E]" />
                    </div>
                    <div className="p-3">
                      <h4 className="text-sm text-[#E8E8E5] truncate">{p.name}</h4>
                      <p className="text-xs text-[#85898E]">${p.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-[#25282D]">
        <div className="container mx-auto px-6 flex justify-center gap-4">
          <Link to="/cart-checkout" className="btn-primary">
            Next: Cart & Checkout <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>
      </section>
    </div>
  )
}