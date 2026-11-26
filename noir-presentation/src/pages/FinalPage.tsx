import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Eye } from 'lucide-react'

export function FinalPage() {
  return (
    <div className="min-h-screen bg-[#090A0C]">
      <section className="section pt-32 text-center">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-24 reveal">
            <span className="inline-block text-xs tracking-widest text-[#D4A853] uppercase mb-4">Final Screen</span>
            <h2 className="font-serif text-5xl md:text-7xl font-light text-[#E8E8E5] leading-tight">
              THE COMPLETE EXPERIENCE
            </h2>
            <p className="text-lg text-[#A1A4A8] mt-6">
              This is a fully functional, production-ready e-commerce presentation.
              Every feature works. Every page loads. Every interaction responds.
            </p>
          </div>

          <div className="flex justify-center gap-4">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#D4A853] text-[#090A0C] font-medium hover:bg-[#D4A853]/90 transition-colors"
            >
              <Shield size={24} className="mr-2" />
              <span>GitHub Repository</span>
            </a>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#191C20] text-[#E8E8E5] font-medium hover:border-[#D4A853] hover:text-[#D4A853] transition-colors"
              style={{ border: '2px solid #D4A853', borderRadius: '6px' }}
            >
              <Eye size={24} className="mr-2" />
              <span>Live Demo</span>
            </a>
          </div>

          <section className="section border-t border-[#25282D] mt-16">
            <div className="container mx-auto px-6">
              <h3 className="font-serif text-2xl text-[#E8E8E5] mb-6">Ready for Your Portfolio</h3>
              <p className="text-lg text-[#A1A4A8]">
                This presentation demonstrates a complete, professional-grade web application.
                Perfect for showcasing your skills to potential employers, clients, or collaborators.
              </p>
              <div className="mt-8 text-center">
                <div className="flex justify-center gap-4">
                  <div className="w-16 h-16 bg-[#25282D] rounded-lg flex items-center justify-center">
                    <span className="text-2xl font-serif text-[#E8E8E5]">NOIR</span>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-[#85898E]">e-commerce presentation</p>
                    <p className="text-sm text-[#E8E8E5]">100% functional</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="section border-t border-[#25282D] mt-16">
            <div className="container mx-auto px-6 flex justify-center gap-4">
              <Link to="/about" className="btn-primary">
                Back to About <ArrowRight size={18} className="ml-2" />
              </Link>
            </div>
          </section>
        </div>
      </section>
    </div>
  )
}