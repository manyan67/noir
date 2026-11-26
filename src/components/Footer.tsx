import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-[#191C20] border-t border-[#25282D]">
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-12">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <span className="font-['Cormorant_Garamond'] text-2xl tracking-[0.2em] text-[#E8E8E5]">
              NOIR
            </span>
            <span className="text-[10px] tracking-[0.3em] text-[#85898E] uppercase hidden sm:block">
              Atelier
            </span>
          </div>

          <p className="mt-4 text-sm text-[#A1A4A8] max-w-xs">
            Premium eyewear since 2024. Crafted for those who see beyond.
          </p>
        </div>

        {/* Navigation Columns */}
        <div className="flex flex-col md:flex-row gap-12 mb-12">
          <nav>
            <h4 className="font-medium text-sm text-[#E8E8E5] mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-[#D4A853] transition-colors text-[#A1A4A8]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/catalog" className="hover:text-[#D4A853] transition-colors text-[#A1A4A8]">
                  Catalog
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#D4A853] transition-colors text-[#A1A4A8]">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#D4A853] transition-colors text-[#A1A4A8]">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <nav>
            <h4 className="font-medium text-sm text-[#E8E8E5] mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/privacy" className="hover:text-[#D4A853] transition-colors text-[#A1A4A8]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#D4A853] transition-colors text-[#A1A4A8]">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/returns" className="hover:text-[#D4A853] transition-colors text-[#A1A4A8]">
                  Returns
                </Link>
              </li>
            </ul>
          </nav>

          <nav>
            <h4 className="font-medium text-sm text-[#E8E8E5] mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-[#A1A4A8]">
              <li>Email: info@noireyewear.com</li>
              <li>Phone: +1 (234) 567-8900</li>
              <li>Address: 101 Luxury Ave, Fashion District, City</li>
            </ul>
          </nav>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-[#25282D] flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#85898E]">
          <p>2024 NOIR EYEWEAR. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-[#D4A853] transition-colors">
              Instagram
            </a>
            <a href="#" className="hover:text-[#D4A853] transition-colors">
              Facebook
            </a>
            <a href="#" className="hover:text-[#D4A853] transition-colors">
              Twitter
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}