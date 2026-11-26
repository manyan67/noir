import { Link } from 'react-router-dom'
import { ArrowRight, X } from 'lucide-react'

export function CartCheckoutShowcasePage() {
  return (
    <div className="min-h-screen bg-[#090A0C]">
      <section className="section pt-32">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16 reveal">
            <span className="inline-block text-xs tracking-widest text-[#D4A853] uppercase mb-4">Cart & Checkout</span>
            <h2 className="font-serif text-5xl md:text-7xl font-light text-[#E8E8E5] leading-tight">
              SHOPPING BAG
            </h2>
            <p className="text-lg text-[#A1A4A8] mt-6">
              Full cart workflow with quantities, totals, and 3-step checkout demo.
            </p>
          </div>

          {/* Cart Mockup */}
          <div className="reveal mb-20">
            <div className="bg-[#191C20] rounded-2xl p-4 border border-[#25282D] shadow-2xl">
              <div className="flex gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-[#5B5B5B]" />
                <div className="w-3 h-3 rounded-full bg-[#5B5B5B]" />
                <div className="w-3 h-3 rounded-full bg-[#5B5B5B]" />
              </div>
              <div className="bg-[#090A0C] rounded-lg p-8 min-h-[500px]">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  {/* Cart Empty State */}
                  <div className="reveal">
                    <div className="aspect-square bg-[#25282D] flex items-center justify-center">
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-[#85898E]">
                        <path d="M6 6L3 14L13 14L17 6M3 6H21M6 6L5 3H2L3 6M13 14L17 6M13 14H21M13 14L9 20H17"/>
                      </svg>
                    </div>
                    <h3 className="text-center text-[#A1A4A8] my-4">Your bag is empty</h3>
                    <Link to="/catalog" className="text-center btn-primary">Browse Collection</Link>
                  </div>

                  {/* Cart Item 1 */}
                  <div className="reveal" style={{ transitionDelay: '0.1s' }}>
                    <div className="flex gap-3 mb-4">
                      <img
                        src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=200&q=80"
                        alt="NOIR Classic"
                        className="w-16 h-16 rounded object-cover"
                      />
                      <div className="flex-1">
                        <h4 className="text-[#E8E8E5] font-medium">NOIR CLASSIC</h4>
                        <p className="text-sm text-[#85898E]">Stainless Steel, Polarized UV400</p>
                      </div>
                      <div className="w-12 h-4 bg-[#25282D] rounded overflow-hidden flex items-center">
                        <span className="px-2 text-[10px] text-[#E8E8E5]">2</span>
                      </div>
                      <button className="text-xs text-[#D4A853] hover:text-[#E8E8E5] transition-colors">
                        <X size={12} />
                      </button>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[#85898E]">Subtotal</span>
                      <span className="text-[#E8E8E5] font-medium">$560.00</span>
                    </div>
                  </div>

                  {/* Cart Item 2 */}
                  <div className="reveal" style={{ transitionDelay: '0.2s' }}>
                    <div className="flex gap-3 mb-4">
                      <img
                        src="https://images.unsplash.com/photo-1577803645773-f96470509666?w=200&q=80"
                        alt="NOIR ONE"
                        className="w-16 h-16 rounded object-cover"
                      />
                      <div className="flex-1">
                        <h4 className="text-[#E8E8E5] font-medium">NOIR ONE</h4>
                        <p className="text-sm text-[#85898E]">Titanium, Polarized UV400</p>
                      </div>
                      <div className="w-12 h-4 bg-[#25282D] rounded overflow-hidden flex items-center">
                        <span className="px-2 text-[10px] text-[#E8E8E5]">1</span>
                      </div>
                      <button className="text-xs text-[#D4A853] hover:text-[#E8E8E5] transition-colors">
                        <X size={12} />
                      </button>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[#85898E]">Subtotal</span>
                      <span className="text-[#E8E8E5] font-medium">$320.00</span>
                    </div>
                  </div>

                  {/* Order Summary */}
                  <div className="reveal" style={{ transitionDelay: '0.3s' }}>
                    <div className="bg-[#191C20] rounded-xl p-6 border border-[#25282D] mt-4">
                      <h3 className="text-xl font-medium text-[#E8E8E5] mb-4">Order Summary</h3>
                      <div className="space-y-3 text-sm text-[#85898E]">
                        <div className="flex justify-between">
                          <span>Subtotal</span>
                          <span>$880.00</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Shipping</span>
                          <span>$25.00</span>
                        </div>
                        <div className="flex justify-between border-t border-[#25282D] pt-4">
                          <span>Tax (8%)</span>
                          <span>$70.40</span>
                        </div>
                        <div className="flex justify-between font-medium text-xl">
                          <span>Total</span>
                          <span>$975.40</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Checkout Flow */}
          <div className="reveal bg-[#191C20] rounded-xl p-8 border border-[#25282D] mt-8">
            <h3 className="font-serif text-2xl text-[#E8E8E5] mb-6">Checkout (Demo)</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#D4A853] flex items-center justify-center text-xs font-medium">1</div>
                <span className="text-sm text-[#A1A4A8]">Information</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#25282D] flex items-center justify-center text-sm text-[#85898E]">2</div>
                <span className="text-sm text-[#A1A4A8]">Shipping</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#25282D] flex items-center justify-center text-sm text-[#85898E]">3</div>
                <span className="text-sm text-[#A1A4A8]">Payment</span>
              </div>
            </div>
          </div>

          {/* CTA */}
          <section className="section border-t border-[#25282D]">
            <div className="container mx-auto px-6 flex justify-center gap-4">
              <Link to="/wishlist-account" className="btn-primary">
                Wishlist & Account <ArrowRight size={18} className="ml-2" />
              </Link>
            </div>
          </section>
        </div>
      </section>
    </div>
  )
}