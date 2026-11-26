import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, Heart, User, ShoppingBag } from 'lucide-react';
import { useStore } from '../store/store';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const cartCount = useStore((state) => state.cart.getCartCount());
  const wishlistCount = useStore((state) => state.wishlist.getWishlistCount());

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setSearchQuery('');
  }, [location]);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Catalog', path: '/catalog' },
    { label: 'Sunglasses', path: '/catalog?category=sunglasses' },
    { label: 'Optical', path: '/catalog?category=optical' },
    { label: 'About', path: '/about' },
  ];



  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#090A0C]/95 backdrop-blur-md border-b border-[#25282D]' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="font-['Cormorant_Garamond'] text-2xl tracking-[0.2em] text-[#E8E8E5]">
              NOIR
            </span>
            <span className="text-[10px] tracking-[0.3em] text-[#85898E] uppercase hidden sm:block">
              Atelier
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm tracking-wide transition-colors hover:text-[#D4A853] ${
                  location.pathname === item.path || (item.path === '/catalog' && location.pathname === '/catalog')
                    ? 'text-[#D4A853]'
                    : 'text-[#A1A4A8]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-[#A1A4A8] hover:text-[#E8E8E5] transition-colors"
              aria-label="Search"
            >
              <Search size={20} />
            </button>
            <Link to="/wishlist" className="relative text-[#A1A4A8] hover:text-[#E8E8E5] transition-colors">
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-[#D4A853] text-[#090A0C] text-[10px] rounded-full flex items-center justify-center font-bold">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link to="/cart" className="relative text-[#A1A4A8] hover:text-[#E8E8E5] transition-colors">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-[#D4A853] text-[#090A0C] text-[10px] rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link to="/account" className="text-[#A1A4A8] hover:text-[#E8E8E5] transition-colors">
              <User size={20} />
            </Link>
            <button
              className="md:hidden text-[#A1A4A8] hover:text-[#E8E8E5]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <div className="mt-4">
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#85898E]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search collections..."
                className="w-full bg-[#191C20] border border-[#25282D] rounded-lg px-10 py-3 text-[#E8E8E5] placeholder-[#85898E] focus:outline-none focus:border-[#D4A853]"
                autoFocus
              />
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 bg-[#191C20] rounded-lg p-4">
            <nav className="flex flex-col gap-3">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`py-2 text-sm tracking-wide transition-colors hover:text-[#D4A853] ${
                    location.pathname === item.path ? 'text-[#D4A853]' : 'text-[#A1A4A8]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}