import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export function HomepageShowcasePage() {
  return (
    <div className="min-h-screen bg-[#090A0C]">
      <section className="section pt-32">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16 reveal">
            <span className="inline-block text-xs tracking-widest text-[#D4A853] uppercase mb-4">Homepage</span>
            <h2 className="font-serif text-5xl md:text-7xl font-light text-[#E8E8E5] leading-tight">
              LANDING PAGE
            </h2>
            <p className="text-lg text-[#A1A4A8] mt-6">
              The first impression — a cinematic hero with featured collections.
            </p>
          </div>

          {/* Device Mockups */}
          <div className="flex flex-wrap justify-center gap-8 lg:gap-12 mb-20">
            {/* Desktop */}
            <div className="w-full lg:w-auto reveal">
              <div className="lg:w-[900px] lg:h-[600px] bg-[#191C20] rounded-[20px] p-[12px] border border-[#25282D] shadow-2xl">
                <div className="flex gap-2 mb-3">
                  <div className="w-3 h-3 rounded-full bg-[#5B5B5B]" />
                  <div className="w-3 h-3 rounded-full bg-[#5B5B5B]" />
                  <div className="w-3 h-3 rounded-full bg-[#5B5B5B]" />
                </div>
                <div className="h-[540px] bg-[#090A0C] rounded-[8px] overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=1920&q=80"
                    alt="NOIR Homepage"
                    className="w-full h-full object-cover opacity-40"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#090A0C] via-[#090A0C]/90 to-transparent" />
                  <div className="absolute inset-0 p-12 flex items-center">
                    <div className="max-w-lg">
                      <span className="text-xs tracking-widest text-[#D4A853] uppercase">NEW COLLECTION SS26</span>
                      <h2 className="font-serif text-6xl font-light text-[#E8E8E5] leading-tight mt-4">
                        SEE BEYOND
                      </h2>
                      <p className="text-lg text-[#A1A4A8] mt-4">
                        Precision craftsmanship meets modern vision.
                      </p>
                      <button className="mt-8 px-8 py-4 bg-[#D4A853] text-[#090A0C] font-medium tracking-widest">
                        EXPLORE COLLECTION
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-center mt-4 text-sm text-[#85898E]">
                <MonitorIcon /> Desktop (1440px)
              </div>
            </div>

            {/* Tablet */}
            <div className="w-full lg:w-auto reveal" style={{ transitionDelay: '0.1s' }}>
              <div className="lg:w-[500px] lg:h-[700px] bg-[#191C20] rounded-[30px] p-[8px] border border-[#25282D] shadow-2xl">
                <div className="h-[684px] bg-[#090A0C] rounded-[24px] overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80"
                    alt="NOIR Homepage"
                    className="w-full h-full object-cover opacity-40"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C] via-[#090A0C]/90 to-transparent" />
                  <div className="absolute inset-0 p-8 flex items-end">
                    <div>
                      <span className="text-xs tracking-widest text-[#D4A853] uppercase">NEW COLLECTION SS26</span>
                      <h2 className="font-serif text-4xl font-light text-[#E8E8E5] leading-tight mt-2">
                        SEE BEYOND
                      </h2>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-center mt-4 text-sm text-[#85898E]">
                Tablet (768px)
              </div>
            </div>

            {/* Mobile */}
            <div className="w-full lg:w-auto reveal" style={{ transitionDelay: '0.2s' }}>
              <div className="lg:w-[320px] lg:h-[600px] bg-[#191C20] rounded-[40px] p-[6px] border border-[#25282D] shadow-2xl">
                <div className="h-[588px] bg-[#090A0C] rounded-[34px] overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80"
                    alt="NOIR Homepage"
                    className="w-full h-full object-cover opacity-40"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C] via-[#090A0C]/90 to-transparent" />
                  <div className="absolute inset-0 p-6 flex items-end">
                    <div>
                      <span className="text-xs tracking-widest text-[#D4A853] uppercase">SS26</span>
                      <h2 className="font-serif text-3xl font-light text-[#E8E8E5] leading-tight mt-2">
                        SEE BEYOND
                      </h2>
                      <button className="mt-4 px-6 py-2 text-sm bg-[#D4A853] text-[#090A0C] font-medium tracking-widest">
                        EXPLORE
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-center mt-4 text-sm text-[#85898E]">
                Mobile (375px)
              </div>
            </div>
          </div>

          {/* Section Breakdown */}
          <div className="max-w-4xl mx-auto">
            <div className="reveal bg-[#191C20] rounded-xl p-8 border border-[#25282D]">
              <h3 className="font-serif text-2xl text-[#E8E8E5] mb-6">Section Breakdown</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { num: '01', title: 'Hero Section', desc: 'Full-viewport hero with background image, headline, CTA button' },
                  { num: '02', title: 'Categories', desc: 'Three category cards: Sunglasses, Optical, Unisex' },
                  { num: '03', title: 'Featured Products', desc: 'Grid of 4 featured products with hover effects' },
                  { num: '04', title: 'Philosophy', desc: 'Brand philosophy section with 3 value propositions' },
                  { num: '05', title: 'Newsletter', desc: 'Email subscription form for exclusive updates' },
                ].map((section) => (
                  <div key={section.num} className="flex gap-4 p-4 bg-[#25282D] rounded-lg">
                    <span className="font-serif text-2xl text-[#D4A853]">{section.num}</span>
                    <div>
                      <h4 className="font-medium text-[#E8E8E5]">{section.title}</h4>
                      <p className="text-sm text-[#A1A4A8] mt-1">{section.desc}</p>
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
          <Link to="/catalog" className="btn-primary">
            Next: Catalog <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>
      </section>
    </div>
  )
}

function MonitorIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="inline-block mr-1">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  )
}