import { Link } from 'react-router-dom'
import { ArrowRight, Target, Code, Palette, Users, Shield, Globe } from 'lucide-react'

export function AboutProjectPage() {
  const features = [
    { icon: Target, title: 'PURPOSE', desc: 'Showcase a complete, production-ready e-commerce project for portfolio and client presentations.' },
    { icon: Code, title: 'STACK', desc: 'React 18, TypeScript, Vite, Tailwind CSS v3, Zustand v5, React Router v6 — modern, scalable architecture.' },
    { icon: Palette, title: 'DESIGN SYSTEM', desc: 'Dark Premium aesthetic with custom color palette, Cormorant Garamond + Manrope typography, consistent spacing.' },
    { icon: Users, title: 'USER EXPERIENCE', desc: 'Full user flows: catalog with filters/search, product details, cart, checkout, wishlist, account — all functional.' },
    { icon: Shield, title: 'QUALITY', desc: 'TypeScript strict mode, ESLint, clean architecture, localStorage persistence, accessible markup, responsive design.' },
    { icon: Globe, title: 'DEPLOYMENT READY', desc: 'Configured for GitHub Pages with correct base paths, production builds, CI/CD ready via GitHub Actions.' },
  ]

  return (
    <div className="min-h-screen bg-[#090A0C]">
      <section className="section pt-32">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-24 reveal">
            <span className="inline-block text-xs tracking-widest text-[#D4A853] uppercase mb-4">About the Project</span>
            <h2 className="font-serif text-5xl md:text-7xl font-light text-[#E8E8E5] leading-tight mb-6">
              CONCEPT & IDEA
            </h2>
            <p className="text-lg text-[#A1A4A8] leading-relaxed">
              NOIR is a premium eyewear e-commerce platform built as a complete, professional-grade web application.
              Every page, interaction, and data flow is fully implemented — not a prototype, not a mockup.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                className="reveal bg-[#191C20] rounded-xl p-8 border border-[#25282D] hover:border-[#D4A853]/50 transition-colors"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="w-14 h-14 bg-[#25282D] rounded-lg flex items-center justify-center mb-6 text-[#D4A853]">
                  <feature.icon size={28} />
                </div>
                <h3 className="font-serif text-2xl text-[#E8E8E5] mb-3">{feature.title}</h3>
                <p className="text-[#A1A4A8] leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="section bg-[#191C20] border-y border-[#25282D]">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16 reveal">
            <span className="inline-block text-xs tracking-widest text-[#D4A853] uppercase mb-4">Technology Stack</span>
            <h2 className="font-serif text-5xl md:text-6xl font-light text-[#E8E8E5] leading-tight">
              BUILT WITH MODERN TOOLS
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-4 reveal">
            {[
              { name: 'React 18', color: '#61DAFB' },
              { name: 'TypeScript', color: '#3178C6' },
              { name: 'Vite', color: '#646CFF' },
              { name: 'Tailwind CSS', color: '#06B6D4' },
              { name: 'Zustand v5', color: '#D4A853' },
              { name: 'React Router v6', color: '#CA4245' },
              { name: 'Lucide React', color: '#E8E8E5' },
              { name: 'GitHub Pages', color: '#181717' },
            ].map((tech) => (
              <span
                key={tech.name}
                className="px-4 py-2 text-sm font-medium rounded-full border"
                style={{ borderColor: tech.color, color: tech.color }}
              >
                {tech.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Project Scope */}
      <section className="section">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16 reveal">
            <span className="inline-block text-xs tracking-widest text-[#D4A853] uppercase mb-4">Project Scope</span>
            <h2 className="font-serif text-5xl md:text-6xl font-light text-[#E8E8E5] leading-tight">
              WHAT'S INCLUDED
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              { category: 'Core Pages', items: ['Home / Landing', 'Catalog (Filters/Search/Sort)', 'Product Detail', 'Shopping Cart', 'Checkout (3-Step Demo)', 'Wishlist', 'User Account (Demo Auth)', 'About', 'Contact'] },
              { category: 'Features', items: ['12 Real Products', 'LocalStorage Persistence', 'Cart Totals (Tax/Shipping)', 'Wishlist Toggle', 'Responsive Navigation', 'Search & Filter System', 'Quantity Selectors', 'Form Validation'] },
              { category: 'Technical', items: ['TypeScript Strict Mode', 'Zustand State Management', 'React Router v6', 'Component Architecture', 'CSS Variables', 'Custom Animations', 'Accessibility (ARIA)', 'Production Build Config'] },
              { category: 'Design', items: ['Dark Premium Palette', 'Cormorant Garamond', 'Manrope Sans', 'Consistent Spacing', 'Hover/Focus States', 'Loading States', 'Empty States', 'Error Handling'] },
            ].map((section, i) => (
              <div key={i} className="reveal bg-[#191C20] rounded-xl p-8 border border-[#25282D]" style={{ transitionDelay: `${i * 0.1}s` }}>
                <h3 className="font-serif text-xl text-[#D4A853] mb-6">{section.category}</h3>
                <ul className="space-y-3">
                  {section.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-3 text-[#A1A4A8]">
                      <span className="w-2 h-2 bg-[#D4A853] rounded-full flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="section border-t border-[#25282D]">
        <div className="container mx-auto px-6 flex justify-center gap-4">
          <Link to="/brand" className="btn-primary">
            Next: Brand Style <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>
      </section>
    </div>
  )
}