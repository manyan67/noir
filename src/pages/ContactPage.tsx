import { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-4xl font-medium text-[#E8E8E5] mb-4">CONTACT US</h1>
      <p className="text-lg text-[#A1A4A8] mb-12">
        For press inquiries, partnership opportunities, or customer support, please reach out to our team.
      </p>

      {submitted && (
        <div className="max-w-md mb-12 bg-[#D4A853]/10 border border-[#D4A853]/30 rounded-lg p-6 text-[#E8E8E5]">
          <p className="font-medium mb-2">Message Sent Successfully</p>
          <p className="text-sm text-[#A1A4A8]">Thank you for reaching out. We'll respond within 24-48 hours.</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="lg:col-span-1">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm text-[#A1A4A8] mb-2">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-[#191C20] border border-[#25282D] rounded-lg px-4 py-3 text-[#E8E8E5] placeholder-[#85898E] focus:outline-none focus:border-[#D4A853]"
                placeholder="John Smith"
              />
            </div>
            <div>
              <label className="block text-sm text-[#A1A4A8] mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-[#191C20] border border-[#25282D] rounded-lg px-4 py-3 text-[#E8E8E5] placeholder-[#85898E] focus:outline-none focus:border-[#D4A853]"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label className="block text-sm text-[#A1A4A8] mb-2">Subject</label>
              <select
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full bg-[#191C20] border border-[#25282D] rounded-lg px-4 py-3 text-[#E8E8E5] focus:outline-none focus:border-[#D4A853]"
              >
                <option value="">Customer Support</option>
                <option value="press">Press & Media</option>
                <option value="wholesale">Wholesale & Retail</option>
                <option value="careers">Careers</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-[#A1A4A8] mb-2">Message</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={5}
                className="w-full bg-[#191C20] border border-[#25282D] rounded-lg px-4 py-3 text-[#E8E8E5] placeholder-[#85898E] focus:outline-none focus:border-[#D4A853]"
                placeholder="How can we help you?"
              />
            </div>
            <button type="submit" className="btn-primary w-full py-4">
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="lg:col-span-1 bg-[#191C20] rounded-xl p-8 border border-[#25282D]">
          <h2 className="text-2xl font-medium text-[#E8E8E5] mb-8">Contact Information</h2>
          <div className="space-y-8">
            <div className="flex gap-4">
              <MapPin size={24} className="text-[#D4A853] shrink-0" />
              <div>
                <p className="font-medium text-[#E8E8E5]">NOIR EYEWEAR ATELIER</p>
                <p className="text-[#A1A4A8] text-sm">101 Luxury Avenue<br />Fashion District<br />City, Country 10001</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone size={24} className="text-[#D4A853] shrink-0" />
              <div>
                <p className="font-medium text-[#E8E8E5]">Customer Service</p>
                <p className="text-[#A1A4A8] text-sm">+1 (234) 567-8900<br />Mon - Fri, 9 AM - 6 PM EST</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Mail size={24} className="text-[#D4A853] shrink-0" />
              <div>
                <p className="font-medium text-[#E8E8E5]">Email</p>
                <p className="text-[#A1A4A8] text-sm">hello@noireyewear.com<br />support@noireyewear.com</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock size={24} className="text-[#D4A853] shrink-0" />
              <div>
                <p className="font-medium text-[#E8E8E5]">Store Hours</p>
                <p className="text-[#A1A4A8] text-sm">Mon - Sat: 10 AM - 8 PM<br />Sun: 12 PM - 6 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Delivery & Returns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <div className="bg-[#191C20] rounded-xl p-8 border border-[#25282D]">
          <h3 className="text-xl font-medium text-[#E8E8E5] mb-4">Shipping & Delivery</h3>
          <ul className="space-y-3 text-[#A1A4A8] text-sm">
            <li>Free standard shipping on orders over $250</li>
            <li>Express shipping available for $45</li>
            <li>All orders shipped with signature required</li>
            <li>Processing time: 1-2 business days</li>
            <li>Delivery: 5-7 business days (standard)</li>
            <li>International shipping available</li>
          </ul>
        </div>
        <div className="bg-[#191C20] rounded-xl p-8 border border-[#25282D]">
          <h3 className="text-xl font-medium text-[#E8E8E5] mb-4">Returns & Exchanges</h3>
          <ul className="space-y-3 text-[#A1A4A8] text-sm">
            <li>30-day return policy for unworn items</li>
            <li>Items must include original packaging</li>
            <li>Personalized items are final sale</li>
            <li>Refunds processed within 7-10 business days</li>
            <li>Exchange for store credit available</li>
            <li>Contact support to initiate a return</li>
          </ul>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-2xl mb-16">
        <h2 className="text-2xl font-medium text-[#E8E8E5] mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[{
            q: 'Do you offer prescription lenses?',
            a: 'Yes. All our optical frames can be fitted with prescription lenses by our in-house optometrists.'
          }, {
            q: 'Can I try frames at home?',
            a: 'We offer a home try-on program for up to 3 frames, delivered with prepaid return shipping.'
          }, {
            q: 'Are your lenses UV protected?',
            a: 'All our sunglasses feature UV400 protection as standard, blocking 100% of UVA and UVB rays.'
          }, {
            q: 'Where are your frames made?',
            a: 'Our frames are handcrafted in Japan, Italy, and Switzerland using traditional methods.'
          }].map((faq, i) => (
            <div key={i} className="bg-[#191C20] rounded-lg p-4 border border-[#25282D]">
              <h4 className="font-medium text-[#E8E8E5] mb-2">{faq.q}</h4>
              <p className="text-[#A1A4A8] text-sm">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}