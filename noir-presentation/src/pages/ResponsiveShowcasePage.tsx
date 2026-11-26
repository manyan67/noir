import { Link } from 'react-router-dom'
import { ArrowRight, Monitor, Tablet, Smartphone } from 'lucide-react'

export function ResponsiveShowcasePage() {
  return (
    <div className="min-h-screen bg-[#090A0C]">
      <section className="section pt-32">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16 reveal">
            <span className="inline-block text-xs tracking-widest text-[#D4A853] uppercase mb-4">Responsive Design</span>
            <h2 className="font-serif text-5xl md:text-7xl font-light text-[#E8E8E5] leading-tight">
              EVERY DEVICE
            </h2>
            <p className="text-lg text-[#A1A4A8] mt-6">
              Fully responsive across all breakpoints — mobile, tablet, and desktop.
            </p>
          </div>

          {/* Device Preview */}
          <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 mb-20">
            {/* Desktop */}
            <div className="reveal flex flex-col items-center">
              <div className="w-full max-w-[700px] bg-[#191C20] rounded-[16px] p-[10px] border border-[#25282D] shadow-2xl">
                <div className="h-[400px] bg-[#090A0C] rounded-[8px] overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1577803645773-f96470509666?w=800&q=80"
                    alt="Desktop view"
                    className="w-full h-full object-cover opacity-40"
                  />
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <h3 className="font-serif text-2xl text-[#E8E8E5]">Desktop</h3>
                    <p className="text-sm text-[#85898E]">1440px and above</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 text-sm text-[#85898E] flex items-center gap-2">
                <Monitor size={16} /> Desktop (1440px)
              </div>
            </div>

            {/* Tablet */}
            <div className="reveal flex flex-col items-center" style={{ transitionDelay: '0.1s' }}>
              <div className="w-[260px] h-[340px] bg-[#191C20] rounded-[24px] p-[6px] border border-[#25282D] shadow-2xl">
                <div className="h-[328px] bg-[#090A0C] rounded-[18px] overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&q=80"
                    alt="Tablet view"
                    className="w-full h-full object-cover opacity-40"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C] via-transparent to-transparent" />
                  <div className="absolute inset-0 flex items-end p-4">
                    <div>
                      <h3 className="font-serif text-lg text-[#E8E8E5]">Tablet</h3>
                      <p className="text-xs text-[#85898E]">768px - 1023px</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 text-sm text-[#85898E] flex items-center gap-2">
                <Tablet size={16} /> Tablet (768px)
              </div>
            </div>

            {/* Mobile */}
            <div className="reveal flex flex-col items-center" style={{ transitionDelay: '0.2s' }}>
              <div className="w-[180px] h-[360px] bg-[#191C20] rounded-[24px] p-[4px] border border-[#25282D] shadow-2xl">
                <div className="h-[352px] bg-[#090A0C] rounded-[20px] overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1577803645773-f96470509666?w=400&q=80"
                    alt="Mobile view"
                    className="w-full h-full object-cover opacity-40"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C] via-transparent to-transparent" />
                  <div className="absolute inset-0 flex items-end p-3">
                    <div>
                      <h3 className="font-serif text-base text-[#E8E8E5]">Mobile</h3>
                      <p className="text-xs text-[#85898E]">375px - 767px</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 text-sm text-[#85898E] flex items-center gap-2">
                <Smartphone size={16} /> Mobile (375px)
              </div>
            </div>
          </div>

          {/* Breakpoints */}
          <div className="reveal bg-[#191C20] rounded-xl p-8 border border-[#25282D] max-w-4xl mx-auto">
            <h3 className="font-serif text-2xl text-[#E8E8E5] mb-6">Responsive Breakpoints</h3>
            <div className="space-y-3">
              {[
                { label: 'Mobile Portrait', size: '375px', container: 'Stacked columns' },
                { label: 'Mobile Large', size: '390px', container: 'Stacked columns' },
                { label: 'Tablet', size: '768px', container: '2-column grids' },
                { label: 'Desktop', size: '1024px', container: '3-4 column grids' },
                { label: 'Wide Desktop', size: '1440px', container: 'Full layout' },
              ].map((bp, i) => (
                <div key={i} className="flex items-center justify-between py-3 border-b border-[#25282D] last:border-0">
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-[#D4A853] rounded-full" />
                    <span className="text-sm text-[#A1A4A8]">{bp.label}</span>
                  </div>
                  <span className="text-sm font-mono text-[#E8E8E5]">{bp.size}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <section className="section border-t border-[#25282D]">
            <div className="container mx-auto px-6 flex justify-center gap-4">
              <Link to="/features" className="btn-primary">
                Next: Features <ArrowRight size={18} className="ml-2" />
              </Link>
            </div>
          </section>
        </div>
      </section>
    </div>
  )
}