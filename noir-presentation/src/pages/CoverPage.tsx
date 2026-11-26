import { Link } from 'react-router-dom'
import { ArrowRight, Eye, Sparkles } from 'lucide-react'

export function CoverPage() {
  return (
    <div className="min-h-screen bg-[#090A0C] relative flex items-center">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=1920&q=80"
          alt="NOIR Eyewear"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090A0C] via-[#090A0C]/95 to-[#090A0C]/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#D4A853]/5 to-transparent" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-[#D4A853]/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${15 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#191C20]/50 border border-[#25282D] rounded-full mb-8 reveal">
            <Sparkles size={14} className="text-[#D4A853]" />
            <span className="text-xs tracking-widest uppercase text-[#D4A853]">Professional Web Presentation</span>
          </div>

          {/* Main Title */}
          <div className="reveal reveal-delay-1">
            <span className="inline-block text-xs tracking-widest text-[#D4A853] uppercase mb-4">NOIR</span>
            <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-light text-[#E8E8E5] leading-[0.95] tracking-tight">
              SEE BEYOND
              <br />
              <span className="text-2xl md:text-3xl lg:text-4xl font-medium tracking-[0.2em]">DEFINE YOURSELF</span>
            </h1>
          </div>

          {/* Subtitle */}
          <p className="reveal reveal-delay-2 mt-8 text-lg md:text-xl lg:text-2xl text-[#A1A4A8] max-w-2xl leading-relaxed">
            A premium dark-themed e-commerce experience — crafted with precision, designed for portfolio presentation.
          </p>

          {/* CTA Buttons */}
          <div className="reveal reveal-delay-3 mt-12 flex flex-col sm:flex-row gap-4">
            <Link
              to="/about"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#D4A853] text-[#090A0C] font-medium tracking-widest hover:bg-[#D4A853]/90 transition-all duration-300"
            >
              Explore Presentation
              <ArrowRight size={20} />
            </Link>
            <a
              href="#"
              className="inline-flex items-center gap-3 px-8 py-4 bg-transparent border border-[#25282D] text-[#E8E8E5] font-medium tracking-widest hover:border-[#D4A853] hover:text-[#D4A853] transition-all duration-300"
            >
              <Eye size={20} />
              View Live Store
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce reveal reveal-delay-3" style={{ transitionDelay: '0.6s' }}>
            <div className="w-px h-16 bg-gradient-to-b from-[#D4A853]/50 to-transparent" />
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D4A853" strokeWidth="1.5" className="mt-2">
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {/* Stats bar */}
        <div className="absolute bottom-20 left-0 right-0 reveal reveal-delay-2" style={{ transitionDelay: '0.4s' }}>
          <div className="container mx-auto px-6">
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 text-center">
              <div>
                <div className="font-serif text-4xl md:text-5xl text-[#E8E8E5]">12</div>
                <div className="text-xs tracking-widest uppercase text-[#85898E] mt-1">Products</div>
              </div>
              <div className="relative">
                <div className="w-px h-12 bg-[#25282D] mx-auto" />
              </div>
              <div>
                <div className="font-serif text-4xl md:text-5xl text-[#E8E8E5">9</div>
                <div className="text-xs tracking-widest uppercase text-[#85898E] mt-1">Pages</div>
              </div>
              <div className="relative">
                <div className="w-px h-12 bg-[#25282D] mx-auto" />
              </div>
              <div>
                <div className="font-serif text-4xl md:text-5xl text-[#E8E8E5">100%</div>
                <div className="text-xs tracking-widest uppercase text-[#85898E] mt-1">Responsive</div>
              </div>
              <div className="relative">
                <div className="w-px h-12 bg-[#25282D] mx-auto" />
              </div>
              <div>
                <div className="font-serif text-4xl md:text-5xl text-[#E8E8E5">TS</div>
                <div className="text-xs tracking-widest uppercase text-[#85898E] mt-1">TypeScript</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}