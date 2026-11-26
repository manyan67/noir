import { Link } from 'react-router-dom'
import { ArrowRight, Palette, Type, Square } from 'lucide-react'

export function BrandStylePage() {
  const colors = [
    { name: 'Background Primary', value: '#090A0C', usage: 'Main page background' },
    { name: 'Background Secondary', value: '#191C20', usage: 'Cards, sections' },
    { name: 'Background Tertiary', value: '#25282D', usage: 'Borders, separators' },
    { name: 'Gray Cool', value: '#85898E', usage: 'Muted text, icons' },
    { name: 'Text Light', value: '#E8E8E5', usage: 'Primary text' },
    { name: 'Text Secondary', value: '#A1A4A8', usage: 'Secondary text' },
    { name: 'Accent Gold', value: '#D4A853', usage: 'CTAs, highlights' },
  ]

  const typography = [
    { font: 'Cormorant Garamond', use: 'Headings, brand name', weight: '300-400', sample: 'SEE BEYOND' },
    { font: 'Manrope', use: 'Body text, UI elements', weight: '400-600', sample: 'Premium eyewear for those who define their own style.' },
  ]

  return (
    <div className="min-h-screen bg-[#090A0C]">
      <section className="section pt-32">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-24 reveal">
            <span className="inline-block text-xs tracking-widest text-[#D4A853] uppercase mb-4">Brand Style</span>
            <h2 className="font-serif text-5xl md:text-7xl font-light text-[#E8E8E5] leading-tight">
              VISUAL IDENTITY
            </h2>
            <p className="text-lg text-[#A1A4A8] mt-6">
              A carefully crafted color system and typography that defines the NOIR aesthetic.
            </p>
          </div>

          {/* Color Palette */}
          <div className="mb-24">
            <div className="flex items-center gap-3 mb-10 reveal">
              <Palette className="text-[#D4A853]" size={24} />
              <h3 className="font-serif text-3xl text-[#E8E8E5]">Color Palette</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {colors.map((color, i) => (
                <div
                  key={i}
                  className="reveal bg-[#191C20] rounded-xl overflow-hidden border border-[#25282D]"
                  style={{ transitionDelay: `${i * 0.08}s` }}
                >
                  <div className="h-32 w-full" style={{ backgroundColor: color.value }} />
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-[#E8E8E5]">{color.name}</h4>
                      <span className="text-xs text-[#85898E] font-mono">{color.value}</span>
                    </div>
                    <p className="text-sm text-[#A1A4A8]">{color.usage}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Typography */}
          <div className="mb-24">
            <div className="flex items-center gap-3 mb-10 reveal">
              <Type className="text-[#D4A853]" size={24} />
              <h3 className="font-serif text-3xl text-[#E8E8E5]">Typography</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {typography.map((type, i) => (
                <div
                  key={i}
                  className="reveal bg-[#191C20] rounded-xl p-8 border border-[#25282D]"
                  style={{ transitionDelay: `${i * 0.1}s` }}
                >
                  <div className="mb-6">
                    <div className="text-xs uppercase tracking-widest text-[#85898E] mb-2">Font Family</div>
                    <h4 className="font-serif text-2xl text-[#E8E8E5]">{type.font}</h4>
                    <div className="text-sm text-[#A1A4A8] mt-2">{type.use} · Weight {type.weight}</div>
                  </div>
                  <div className="p-8 bg-[#090A0C] rounded-lg border border-[#25282D]">
                    <div className="font-serif text-2xl text-[#E8E8E5] mb-4">{type.sample}</div>
                    <div className="text-sm text-[#85898E] font-mono">{type.font === 'Cormorant Garamond' ? 'font-serif' : 'font-sans'}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Spacing System */}
          <div className="mb-24">
            <div className="flex items-center gap-3 mb-10 reveal">
              <Square className="text-[#D4A853]" size={24} />
              <h3 className="font-serif text-3xl text-[#E8E8E5]">Spacing System</h3>
            </div>
            <div className="reveal bg-[#191C20] rounded-xl p-8 border border-[#25282D]">
              <div className="space-y-4">
                {[
                  { name: 'Section Padding', value: '100px (desktop) / 60px (mobile)' },
                  { name: 'Container', value: 'Max 1200px, padding 24px' },
                  { name: 'Card Padding', value: '32px' },
                  { name: 'Grid Gap', value: '24px (6 in Tailwind)' },
                  { name: 'Border Radius', value: '4px (buttons) / 8px (cards)' },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center py-3 border-b border-[#25282D] last:border-0">
                    <span className="text-[#A1A4A8]">{item.name}</span>
                    <span className="text-[#E8E8E5] font-mono text-sm">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Design Principles */}
          <div className="max-w-4xl mx-auto">
            <div className="reveal bg-[#191C20] rounded-xl p-12 border border-[#25282D] text-center">
              <h3 className="font-serif text-3xl text-[#E8E8E5] mb-6">DESIGN PRINCIPLES</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { num: '01', title: 'MINIMALISM', desc: 'Remove the unnecessary. Focus on the essential.' },
                  { num: '02', title: 'PRECISION', desc: 'Every pixel placed with intention. Every interaction considered.' },
                  { num: '03', title: 'CONTRAST', desc: 'Dark backgrounds, silver accents. Clear hierarchy.' },
                ].map((p, i) => (
                  <div key={i} className="text-center">
                    <div className="text-4xl font-serif text-[#D4A853] mb-3">{p.num}</div>
                    <h4 className="font-medium text-lg text-[#E8E8E5] mb-2">{p.title}</h4>
                    <p className="text-sm text-[#A1A4A8]">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-[#25282D]">
        <div className="container mx-auto px-6 flex justify-center gap-4">
          <Link to="/homepage" className="btn-primary">
            Next: Homepage <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>
      </section>
    </div>
  )
}