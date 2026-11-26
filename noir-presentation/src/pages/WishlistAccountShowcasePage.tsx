import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Heart, User, LogOut, Eye, MapPin, Phone, Mail, Clock } from 'lucide-react'

export function WishlistAccountShowcasePage() {
  return (
    <div className="min-h-screen bg-[#090A0C]">
      <section className="section pt-32">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16 reveal">
            <span className="inline-block text-xs tracking-widest text-[#D4A853] uppercase mb-4">Wishlist & Account</span>
            <h2 className="font-serif text-5xl md:text-7xl font-light text-[#E8E8E5] leading-tight">
              MY NOIR ACCOUNT
            </h2>
            <p className="text-lg text-[#A1A4A8] mt-6">
              Manage your favorites and profile — all within the dark premium aesthetic.
            </p>
          </div>

          {/* Wishlist Section */}
          <div className="reveal bg-[#191C20] rounded-xl p-8 border border-[#25282D] mb-8">
            <h3 className="font-serif text-2xl text-[#E8E8E5] mb-4">My Wishlist</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
                <p className="text-center text-[#A1A4A8] mt-3">Your wishlist is empty</p>
                <Link to="/catalog" className="mt-4 inline-block text-sm text-[#D4A853] hover:underline">Browse Collection</Link>
              </div>
              <div>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M15.05 5.15A2.828 2.828 0 1 1 2 18.3l5.3 5.3a2.828 2.828 0 0 0 4 0l5.3-5.3a2.828 2.828 0 1 1-4-4L2 18.3z" />
                </svg>
                <p className="text-center text-[#A1A4A8] mt-3">0 item saved</p>
              </div>
            </div>
            <div className="flex justify-center">
              <button className="btn-primary px-6 py-3 mb-4">Add to Wishlist from Cart</button>
              <button className="btn-secondary px-6 py-3 text-sm border border-[#85898E] hover:border-[#D4A853] hover:text-[#D4A853] transition-colors">
                Browse Products
              </button>
            </div>
          </div>

          {/* Account Section */}
          <div className="reveal bg-[#191C20] rounded-xl p-8 border border-[#25282D]">
            <h3 className="font-serif text-2xl text-[#E8E8E5] mb-4">Account Dashboard</h3>

            {/* User Profile */}
            <div className="mb-8">
              <div className="flex flex-col sm:flex-row gap-3 mb-4">
                <div className="w-14 h-14 bg-[#25282D] rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="font-serif text-2xl text-[#E8E8E5]">N</span>
                </div>
                <div>
                  <h4 className="font-medium text-lg text-[#E8E8E5]">Demo User</h4>
                  <p className="text-sm text-[#A1A4A8]">demo@noireyewear.com</p>
                </div>
              </div>
              <button className="mt-4 w-full py-3 bg-transparent border border-[#25282D] text-left text-sm text-[#A1A4A8] hover:border-[#D4A853] hover:text-[#D4A853] transition-colors">
                <LogOut size={16} className="mr-2" /> Log out
              </button>
            </div>

            {/* Order History */}
            <section>
              <h4 className="font-medium text-lg text-[#E8E8E5] mb-4">Order History</h4>
              <div className="space-y-3">
                {['Order #1', 'Order #2', 'Order #3'].map((order, i) => (
                  <div key={i} className="bg-[#25282D] rounded-lg p-4 border border-[#25282D]">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-[#85898E]">{order}</span>
                      <span className={`text-xs rounded px-2 py-1 capitalize ${['Delivered','Shipped','Pending'][i] === 'Delivered' ? 'bg-[#D4A853]/20 text-[#D4A853]' : 'bg-[#D4A853]/10 text-[#D4A853] text-xs capitalize'}`}>{['Delivered','Shipped','Pending'][i]}</span>
                    </div>
                    <p className="text-sm text-[#A1A4A8] mb-2">NOIR CLASSIC</p>
                    <div className="flex justify-between text-sm">
                      <span className="text-[#A1A4A8]">Total</span>
                      <span className="text-[#E8E8E5]">$280.00</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Wishlist Summary */}
            <section className="mt-8 pt-8 border-t border-[#25282D]">
              <h4 className="font-medium text-lg text-[#E8E8E5] mb-4">Wishlist</h4>
              <p className="text-sm text-[#A1A4A8] mb-4">0 item saved</p>
              <Link to="/wishlist" className="btn-secondary text-sm inline-block">
                View Wishlist
              </Link>
            </section>
          </div>

          {/* CTA */}
          <section className="section border-t border-[#25282D]">
            <div className="container mx-auto px-6 flex justify-center gap-4">
              <Link to="/responsive" className="btn-primary">
                Responsive <ArrowRight size={18} className="ml-2" />
              </Link>
            </div>
          </section>
        </div>
      </section>
    </div>
  )
}