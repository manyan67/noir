import { Link } from 'react-router-dom'
import { ArrowRight, ShoppingBag, Heart, Search, Filter, User, Shield, Smartphone, Zap, CheckCircle } from 'lucide-react'

export function FeaturesPage() {
  const features = [
    {
      icon: Search,
      title: 'Advanced Search',
      desc: 'Real-time product search with instant results, debounced input handling and empty state feedback.',
    },
    {
      icon: Filter,
      title: 'Multi-Filter System',
      desc: 'Filter by category, gender, frame shape, and price range. All filters are independently toggleable and combinable.',
    },
    {
      icon: ShoppingBag,
      title: 'Cart with Persistence',
      desc: 'Add/remove items, adjust quantities, live totals with tax and shipping. Cart persists between sessions via localStorage.',
    },
    {
      icon: Heart,
      title: 'Wishlist',
      desc: 'Toggle favourites with heart icons. Persisted across sessions. Easy move-to-cart functionality.',
    },
    {
      icon: User,
      title: 'Account Dashboard',
      desc: 'Demo authentication with persistent user data. View order history, profile information, and wishlist summary.',
    },
    {
      icon: Smartphone,
      title: 'Fully Responsive',
      desc: 'Mobile-first design that adapts gracefully from 375px phones to 1440px+ desktops with fluid grids.',
    },
    {
      icon: Shield,
      title: 'Type-Safe Code',
      desc: 'Built with TypeScript in strict mode. Runtime-safe, predictable, and maintainable.',
    },
    {
      icon: Zap,
      title: 'Fast Performance',
      desc: 'Vite-powered bundling with tree-shaking, code splitting, and optimized production builds.',
    },
  ]

  return (
    <div className="min-h-screen bg-[#090A0C]">
      <section className="section pt-32">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16 reveal">
            <span className="inline-block text-xs tracking-widest text-[#D4A853] uppercase mb-4">Functional Features</span>
            <h2 className="font-serif text-5xl md:text-7xl font-light text-[#E8E8E5] leading-tight">
              FULLY FUNCTIONAL
            </h2>
            <p className="text-lg text-[#A1A4A8] mt-6">
              Every interaction works. Every button does what it says.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                className="reveal bg-[#191C20] rounded-xl p-6 border border-[#25282D] hover:border-[#D4A853]/50 transition-colors"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div className="w-12 h-12 bg-[#25282D] rounded-lg flex items-center justify-center mb-4 text-[#D4A853]">
                  <feature.icon size={24} />
                </div>
                <h3 className="font-medium text-lg text-[#E8E8E5] mb-2">{feature.title}</h3>
                <p className="text-sm text-[#A1A4A8] leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>

          {/* Complete Flow List */}
          <div className="reveal mt-16 max-w-4xl mx-auto bg-[#191C20] rounded-xl p-8 border border-[#25282D]">
            <h3 className="font-serif text-2xl text-[#E8E8E5] mb-6">Complete User Flow</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                'Browse catalog with live filters and search',
                'View product details with full specs',
                'Add items to cart with quantity control',
                'Toggle wishlist from product or card',
                'Proceed to 3-step demo checkout',
                'Complete demo order with validation',
                'Sign in to demo account',
                'View order history and wishlist',
              ].map((step, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-[#25282D] rounded-lg">
                  <CheckCircle size={16} className="text-[#D4A853] flex-shrink-0" />
                  <span className="text-sm text-[#A1A4A8]">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-[#25282D]">
        <div className="container mx-auto px-6 flex justify-center gap-4">
          <Link to="/final" className="btn-primary">
            Final Screen <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>
      </section>
    </div>
  )
}