import { Link } from 'react-router-dom';

export function AboutPage() {
  return (
    <div className="container mx-auto px-6 py-12">
      <section className="mb-24 text-center">
        <h1 className="text-5xl md:text-7xl font-medium text-[#E8E8E5] mb-6 tracking-tight">THE NOIR STORY</h1>
        <p className="text-xl text-[#A1A4A8] max-w-3xl mx-auto leading-relaxed">
          Founded in 2024, NOIR began with a simple belief: eyewear should be an extension of identity, not just an accessory.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24 items-center">
        <div className="relative aspect-[4/3] bg-[#191C20] rounded-xl overflow-hidden border border-[#25282D]">
          <img
            src="https://picsum.photos/seed/noir-atelier/800/600.jpg"
            alt="NOIR Atelier"
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h2 className="text-4xl font-medium text-[#E8E8E5] mb-6">CRAFTED WITH PURPOSE</h2>
          <p className="text-[#A1A4A8] mb-4 leading-relaxed">
            Every frame in our collection is handcrafted in our atelier using premium materials sourced from Japan, Italy, and Switzerland. We combine traditional craftsmanship with modern technology to create eyewear that transcends trends.
          </p>
          <p className="text-[#A1A4A8] mb-4 leading-relaxed">
            Our design philosophy centers on the intersection of architecture and human anatomy. Each curve, angle, and proportion is meticulously considered to ensure both aesthetic harmony and exceptional comfort.
          </p>
          <p className="text-[#A1A4A8] leading-relaxed">
            We don't follow seasons. We create enduring pieces that become part of your personal narrative.
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
        {[
          {
            icon: 'eye',
            title: 'PRECISION OPTICS',
            desc: 'Carl Zeiss lenses with anti-reflective, hydrophobic, and oleophobic coatings as standard.'
          },
          {
            icon: 'hammer',
            title: 'ARTISANAL QUALITY',
            desc: 'Each frame undergoes 200+ manual steps and 48-hour quality assurance testing.'
          },
          {
            icon: 'leaf',
            title: 'SUSTAINABLE MATERIALS',
            desc: 'Bio-based acetates, recycled metals, and plastic-free packaging throughout.'
          }
        ].map((item, i) => (
          <div key={i} className="bg-[#191C20] rounded-xl p-8 border border-[#25282D]">
            <div className="w-12 h-12 bg-[#25282D] rounded-lg flex items-center justify-center mb-6 text-[#D4A853]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                {item.icon === 'eye' && (
                  <>
                    <path d="M1 12C1 5.37 5.37 1 12 1s11 4.37 11 11-4.37 11-11 11S1 18.63 1 12z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </>
                )}
                {item.icon === 'hammer' && (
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
            <h3 className="text-xl font-medium text-[#E8E8E5] mb-3">{item.title}</h3>
            <p className="text-[#A1A4A8]">{item.desc}</p>
          </div>
        ))}
      </section>

      <section className="bg-[#191C20] rounded-xl p-12 border border-[#25282D] mb-24">
        <h2 className="text-4xl font-medium text-[#E8E8E5] mb-6 text-center">OUR PHILOSOPHY</h2>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xl text-[#A1A4A8] mb-6 leading-relaxed">
            "SEE BEYOND. DEFINE YOURSELF."
          </p>
          <p className="text-[#A1A4A8] leading-relaxed mb-4">
            Vision is more than sight. It's perspective. It's the lens through which you view the world and, equally important, how the world views you.
          </p>
          <p className="text-[#A1A4A8] leading-relaxed mb-4">
            At NOIR, we believe that true luxury isn't about logos or ostentation. It's about the quiet confidence that comes from wearing something made with intention. Something that fits perfectly, performs flawlessly, and ages gracefully.
          </p>
          <p className="text-[#A1A4A8] leading-relaxed">
            This is eyewear for those who understand that the details define the whole.
          </p>
        </div>
      </section>

      <section className="text-center mb-16">
        <h2 className="text-4xl font-medium text-[#E8E8E5] mb-6">VISIT OUR ATELIER</h2>
        <p className="text-[#A1A4A8] mb-8 max-w-2xl mx-auto">
          Experience our collection in person. Book a private consultation with our eyewear specialists.
        </p>
        <Link to="/contact" className="btn-primary inline-block">Book Appointment</Link>
      </section>
    </div>
  );
}