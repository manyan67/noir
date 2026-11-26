import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ArrowRight, Monitor, Smartphone, Laptop } from 'lucide-react'

export function Nav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  const navItems = [
    { label: 'Cover', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Brand Style', path: '/brand' },
    { label: 'Homepage', path: '/homepage' },
    { label: 'Catalog', path: '/catalog' },
    { label: 'Product', path: '/product' },
    { label: 'Cart & Checkout', path: '/cart-checkout' },
    { label: 'Wishlist & Account', path: '/wishlist-account' },
    { label: 'Responsive', path: '/responsive' },
    { label: 'Features', path: '/features' },
    { label: 'Final', path: '/final' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        location.pathname !== '/' ? 'bg-[#090A0C]/90 backdrop-blur-md border-b border-[#25282D]' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <span className="font-serif text-2xl tracking-[0.2em] text-[#E8E8E5]">NOIR</span>
            <span className="text-[10px] tracking-[0.3em] text-[#85898E] uppercase hidden sm:block">Presentation</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-xs tracking-widest uppercase transition-colors ${
                  location.pathname === item.path ? 'text-[#D4A853]' : 'text-[#A1A4A8]'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs tracking-widest uppercase text-[#85898E] hover:text-[#E8E8E5] transition-colors"
            >
              Open Store
            </a>
          </div>

          <button
            className="md:hidden text-[#A1A4A8] hover:text-[#E8E8E5]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-4 bg-[#191C20] rounded-lg p-4 border border-[#25282D]">
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2 text-xs tracking-widest uppercase transition-colors ${
                    location.pathname === item.path ? 'text-[#D4A853]' : 'text-[#A1A4A8]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-xs tracking-widest uppercase text-[#85898E] hover:text-[#E8E8E5] transition-colors block"
              >
                Open Store
              </a>
            </nav>
          </div>
        )}
      </div>
    </nav>
  )
}