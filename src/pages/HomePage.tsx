import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function HomePage() {
  return (
    <div className="min-h-screen bg-[#090A0C]">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[700px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=1920&q=80"
            alt="Model wearing premium eyewear"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090A0C] via-[#090A0C]/90 to-transparent" />
        </div>
        <div className="relative z-10 container mx-auto px-6">
          <div className="max-w-2xl">
            <span className="inline-block text-xs tracking-widest text-[#D4A853] uppercase mb-4 animate-fadeIn">
              NEW COLLECTION SS26
            </span>
            <h1 className="font-['Cormorant_Garamond'] text-5xl md:text-7xl lg:text-8xl font-light text-[#E8E8E5] leading-tight mb-6 animate-slideUp">
              SEE BEYOND
            </h1>
            <p className="text-lg md:text-xl text-[#A1A4A8] max-w-md mb-10 animate-slideUp delay-100">
              Precision craftsmanship meets modern vision. Handcrafted eyewear for those who define their own style.
            </p>
            <Link
              to="/catalog"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#D4A853] text-[#090A0C] font-medium tracking-wide hover:bg-[#D4A853]/90 transition-colors animate-slideUp delay-200"
            >
              EXPLORE COLLECTION
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
        <div className="absolute bottom-12 left-0 right-0 flex justify-center">
          <div className="animate-bounce text-[#85898E]">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-[#191C20] border-y border-[#25282D]">
        <div className="container mx-auto px-6">
          <h2 className="font-['Cormorant_Garamond'] text-4xl text-[#E8E8E5] text-center mb-12">SHOP BY CATEGORY</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Link
              to="/catalog?category=sunglasses"
              className="group relative h-64 bg-[#090A0C] rounded-xl overflow-hidden border border-[#25282D]"
            >
              <img
                src="https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&q=80"
                alt="Sunglasses"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C]/80 to-transparent flex items-end p-6">
                <div>
                  <h3 className="font-['Cormorant_Garamond'] text-2xl text-[#E8E8E5]">SUNGLASSES</h3>
                  <p className="text-sm text-[#A1A4A8]">Premium UV protection</p>
                </div>
              </div>
            </Link>
            <Link
              to="/catalog?category=optical"
              className="group relative h-64 bg-[#090A0C] rounded-xl overflow-hidden border border-[#25282D]"
            >
              <img
                src="https://images.unsplash.com/photo-1584464491033-06628f3a6b7c?w=600&q=80"
                alt="Optical frames"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C]/80 to-transparent flex items-end p-6">
                <div>
                  <h3 className="font-['Cormorant_Garamond'] text-2xl text-[#E8E8E5]">OPTICAL</h3>
                  <p className="text-sm text-[#A1A4A8]">Prescription ready</p>
                </div>
              </div>
            </Link>
            <Link
              to="/catalog?category=unisex"
              className="group relative h-64 bg-[#090A0C] rounded-xl overflow-hidden border border-[#25282D]"
            >
              <img
                src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80"
                alt="Unisex eyewear"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C]/80 to-transparent flex items-end p-6">
                <div>
                  <h3 className="font-['Cormorant_Garamond'] text-2xl text-[#E8E8E5]">UNISEX</h3>
                  <p className="text-sm text-[#A1A4A8]">Genderless design</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center mb-12">
            <h2 className="font-['Cormorant_Garamond'] text-4xl text-[#E8E8E5]">FEATURED</h2>
            <Link
              to="/catalog"
              className="text-sm tracking-wider text-[#85898E] hover:text-[#D4A853] transition-colors flex items-center gap-1"
            >
              View All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'NOIR ONE', price: 320, img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80' },
              { name: 'NOIR CLASSIC', price: 280, img: 'https://images.unsplash.com/photo-1577803645773-f96470509666?w=400&q=80' },
              { name: 'NOIR EDGE', price: 350, img: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&q=80' },
              { name: 'NOIR SIGNATURE', price: 520, img: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7c?w=400&q=80' },
            ].map((p, i) => (
              <Link
                key={i}
                to="/catalog"
                className="group bg-[#191C20] rounded-xl overflow-hidden border border-[#25282D] hover:border-[#D4A853] transition-colors"
              >
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="p-5">
                  <h3 className="font-medium text-lg text-[#E8E8E5] mb-1">{p.name}</h3>
                  <p className="text-sm text-[#D4A853]">${p.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Philosophy */}
      <section className="py-20 bg-[#191C20] border-y border-[#25282D]">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="font-['Cormorant_Garamond'] text-4xl text-[#E8E8E5] text-center mb-8">THE NOIR PHILOSOPHY</h2>
          <p className="text-lg text-[#A1A4A8] text-center mb-16 max-w-2xl mx-auto">
            "Sight is not just seeing — it's defining yourself."
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: 'eye', title: 'PRECISION OPTICS', desc: 'Carl Zeiss lenses with anti-reflective coatings as standard.' },
              { icon: 'hand', title: 'ARTISANAL QUALITY', desc: '200+ manual steps per frame. 48-hour quality assurance.' },
              { icon: 'leaf', title: 'SUSTAINABLE MATERIALS', desc: 'Bio-based acetates, recycled metals, plastic-free packaging.' },
            ].map((item, i) => (
              <div key={i} className="text-center p-6">
                <div className="w-14 h-14 mx-auto mb-4 bg-[#25282D] rounded-lg flex items-center justify-center text-[#D4A853]">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    {item.icon === 'eye' && (
                      <>
                        <path d="M1 12C1 5.37 5.37 1 12 1s11 4.37 11 11-4.37 11-11 11S1 18.63 1 12z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </>
                    )}
                    {item.icon === 'hand' && (
                      <>
                        <path d="M15.05 5.15A2.828 2.828 0 1 1 2 18.3l5.3 5.3a2.828 2.828 0 0 0 4 0l5.3-5.3a2.828 2.828 0 1 1-4-4L2 18.3z"/>
                        <path d="M17 7l-3 3"/>
                      </>
                    )}
                    {item.icon === 'leaf' && (
                      <>
                        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 17 4.5a3.5 3.5 0 1 1 0 7 6.5c0 0-1.5.5-4.5 0a7 7 0 0 1-4.5-5.4"/>
                        <path d="M13.8 12a2.5 2.5 0 1 1 4.9 0 2.5 2.5 0 1 1-4.9 0z"/>
                      </>
                    )}
                  </svg>
                </div>
                <h3 className="font-medium text-lg text-[#E8E8E5] mb-2">{item.title}</h3>
                <p className="text-sm text-[#A1A4A8]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20">
        <div className="container mx-auto px-6 max-w-xl">
          <div className="bg-[#191C20] rounded-2xl p-8 md:p-12 border border-[#25282D] text-center">
            <h2 className="font-['Cormorant_Garamond'] text-3xl text-[#E8E8E5] mb-4">STAY IN THE LOOP</h2>
            <p className="text-[#A1A4A8] mb-8">Subscribe for exclusive drops and early access.</p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-[#090A0C] border border-[#25282D] rounded-lg px-5 py-3 text-[#E8E8E5] placeholder-[#85898E] focus:outline-none focus:border-[#D4A853]"
              />
              <button type="submit" className="btn-primary px-8 py-3">
                SUBSCRIBE
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}