import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/store';
import { CheckCircle, AlertCircle } from 'lucide-react';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  shipping: 'standard' | 'express';
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
}

export function CheckoutPage() {
  const cartItems = useStore((state) => state.cart.items);
  const clearCart = useStore((state) => state.cart.clearCart);
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'US',
    shipping: 'standard',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const validateStep = (stepNum: number): boolean => {
    const newErrors: FormErrors = {};
    if (stepNum === 1) {
      if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
      if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
      if (!formData.email.trim()) newErrors.email = 'Email is required';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
      if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    }
    if (stepNum === 2) {
      if (!formData.address.trim()) newErrors.address = 'Address is required';
      if (!formData.city.trim()) newErrors.city = 'City is required';
      if (!formData.state.trim()) newErrors.state = 'State/Province is required';
      if (!formData.zipCode.trim()) newErrors.zipCode = 'ZIP/Postal code is required';
      if (!formData.country.trim()) newErrors.country = 'Country is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(1) || !validateStep(2)) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setOrderSuccess(true);
    clearCart();
    setTimeout(() => navigate('/account'), 3000);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);
  const shipping = formData.shipping === 'express' ? 45 : (subtotal > 0 ? 25 : 0);
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (orderSuccess) {
    return (
      <div className="container mx-auto px-6 py-12 max-w-2xl">
        <div className="text-center py-16">
          <CheckCircle size={64} className="text-[#D4A853] mx-auto mb-4" />
          <h1 className="text-3xl font-medium text-[#E8E8E5] mb-4">Order Placed Successfully!</h1>
          <p className="text-[#A1A4A8] mb-8">
            This is a demo order. No payment was processed.
            Your order confirmation has been sent to <strong>{formData.email}</strong>.
          </p>
          <button onClick={() => navigate('/account')} className="btn-primary">
            View My Orders
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-medium text-[#E8E8E5] mb-2">CHECKOUT</h1>
          <div className="flex items-center gap-4 text-sm">
            <span className={`flex items-center gap-1 ${step >= 1 ? 'text-[#D4A853]' : 'text-[#85898E]'}`}>
              <span className={`w-8 h-8 rounded-full flex items-center justify-center border ${
                step >= 1 ? 'border-[#D4A853]' : 'border-[#25282D]'
              }`}>
                {step > 1 ? <CheckCircle size={16} /> : '1'}
              </span>
              Information
            </span>
            <span className="w-16 h-px bg-[#25282D]" />
            <span className={`flex items-center gap-1 ${step >= 2 ? 'text-[#D4A853]' : 'text-[#85898E]'}`}>
              <span className={`w-8 h-8 rounded-full flex items-center justify-center border ${
                step >= 2 ? 'border-[#D4A853]' : 'border-[#25282D]'
              }`}>
                {step > 2 ? <CheckCircle size={16} /> : '2'}
              </span>
              Shipping
            </span>
            <span className="w-16 h-px bg-[#25282D]" />
            <span className={`flex items-center gap-1 ${step >= 3 ? 'text-[#D4A853]' : 'text-[#85898E]'}`}>
              <span className={`w-8 h-8 rounded-full flex items-center justify-center border ${
                step >= 3 ? 'border-[#D4A853]' : 'border-[#25282D]'
              }`}>
                {'3'}
              </span>
              Payment
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {step === 1 && (
            <div>
              <h2 className="text-xl font-medium text-[#E8E8E5] mb-6">Contact Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-[#A1A4A8] mb-2">First Name *</label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className={`w-full bg-[#191C20] border rounded-lg px-4 py-3 text-[#E8E8E5] focus:outline-none ${
                      errors.firstName ? 'border-red-500' : 'border-[#25282D] focus:border-[#D4A853]'
                    }`}
                  />
                  {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
                </div>
                <div>
                  <label className="block text-sm text-[#A1A4A8] mb-2">Last Name *</label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className={`w-full bg-[#191C20] border rounded-lg px-4 py-3 text-[#E8E8E5] focus:outline-none ${
                      errors.lastName ? 'border-red-500' : 'border-[#25282D] focus:border-[#D4A853]'
                    }`}
                  />
                  {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div>
                  <label className="block text-sm text-[#A1A4A8] mb-2">Email *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full bg-[#191C20] border rounded-lg px-4 py-3 text-[#E8E8E5] focus:outline-none ${
                      errors.email ? 'border-red-500' : 'border-[#25282D] focus:border-[#D4A853]'
                    }`}
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-sm text-[#A1A4A8] mb-2">Phone *</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full bg-[#191C20] border rounded-lg px-4 py-3 text-[#E8E8E5] focus:outline-none ${
                      errors.phone ? 'border-red-500' : 'border-[#25282D] focus:border-[#D4A853]'
                    }`}
                  />
                  {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                </div>
              </div>
              <div className="mt-6 flex justify-end">
                <button type="button" onClick={() => validateStep(1) && setStep(2)} className="btn-primary">
                  Continue to Shipping <span className="ml-2">→</span>
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-xl font-medium text-[#E8E8E5] mb-6">Shipping Address</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm text-[#A1A4A8] mb-2">Address *</label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className={`w-full bg-[#191C20] border rounded-lg px-4 py-3 text-[#E8E8E5] focus:outline-none ${
                      errors.address ? 'border-red-500' : 'border-[#25282D] focus:border-[#D4A853]'
                    }`}
                  />
                  {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
                </div>
                <div>
                  <label className="block text-sm text-[#A1A4A8] mb-2">City *</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className={`w-full bg-[#191C20] border rounded-lg px-4 py-3 text-[#E8E8E5] focus:outline-none ${
                      errors.city ? 'border-red-500' : 'border-[#25282D] focus:border-[#D4A853]'
                    }`}
                  />
                  {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                </div>
                <div>
                  <label className="block text-sm text-[#A1A4A8] mb-2">State/Province *</label>
                  <input
                    type="text"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className={`w-full bg-[#191C20] border rounded-lg px-4 py-3 text-[#E8E8E5] focus:outline-none ${
                      errors.state ? 'border-red-500' : 'border-[#25282D] focus:border-[#D4A853]'
                    }`}
                  />
                  {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state}</p>}
                </div>
                <div>
                  <label className="block text-sm text-[#A1A4A8] mb-2">ZIP/Postal Code *</label>
                  <input
                    type="text"
                    value={formData.zipCode}
                    onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                    className={`w-full bg-[#191C20] border rounded-lg px-4 py-3 text-[#E8E8E5] focus:outline-none ${
                      errors.zipCode ? 'border-red-500' : 'border-[#25282D] focus:border-[#D4A853]'
                    }`}
                  />
                  {errors.zipCode && <p className="text-red-500 text-sm mt-1">{errors.zipCode}</p>}
                </div>
                <div>
                  <label className="block text-sm text-[#A1A4A8] mb-2">Country *</label>
                  <select
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full bg-[#191C20] border border-[#25282D] rounded-lg px-4 py-3 text-[#E8E8E5] focus:outline-none focus:border-[#D4A853]"
                  >
                    <option value="US">United States</option>
                    <option value="CA">Canada</option>
                    <option value="UK">United Kingdom</option>
                    <option value="AU">Australia</option>
                    <option value="DE">Germany</option>
                    <option value="FR">France</option>
                    <option value="JP">Japan</option>
                  </select>
                </div>
              </div>

              {/* Shipping Method */}
              <div className="mt-8">
                <h3 className="text-lg font-medium text-[#E8E8E5] mb-4">Shipping Method</h3>
                <div className="space-y-3">
                  {[
                    { value: 'standard', label: 'Standard Shipping', price: 25, days: '5-7 business days' },
                    { value: 'express', label: 'Express Shipping', price: 45, days: '2-3 business days' },
                  ].map((method) => (
                    <label key={method.value} className="flex items-center justify-between p-4 bg-[#191C20] border rounded-lg cursor-pointer transition-colors">
                      <div className="flex items-center gap-4">
                        <input
                          type="radio"
                          name="shipping"
                          value={method.value}
                          checked={formData.shipping === method.value}
                          onChange={(e) => setFormData({ ...formData, shipping: e.target.value as 'standard' | 'express' })}
                          className="accent-[#D4A853]"
                        />
                        <div>
                          <p className="font-medium">{method.label}</p>
                          <p className="text-sm text-[#85898E]">{method.days}</p>
                        </div>
                      </div>
                      <span className="text-[#D4A853] font-medium">${method.price}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex justify-between">
                <button type="button" onClick={() => setStep(1)} className="btn-secondary">
                  ← Back
                </button>
                <button type="button" onClick={() => validateStep(2) && setStep(3)} className="btn-primary">
                  Continue to Payment <span className="ml-2">→</span>
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-xl font-medium text-[#E8E8E5] mb-6">Payment (Demo)</h2>
              <div className="bg-[#191C20] border border-[#25282D] rounded-lg p-6 mb-8">
                <AlertCircle size={20} className="text-[#D4A853] mb-3" />
                <h3 className="text-lg font-medium text-[#E8E8E5] mb-2">Demo Mode</h3>
                <p className="text-[#A1A4A8] mb-4">
                  This is a demonstration checkout. No real payment will be processed.
                  Your order will be recorded in your account for demo purposes.
                </p>
                <div className="bg-[#090A0C] rounded-lg p-4 text-sm text-[#85898E]">
                  <p><strong>Card Number:</strong> 4242 4242 4242 4242 (test)</p>
                  <p><strong>Expiry:</strong> 12/34</p>
                  <p><strong>CVC:</strong> 123</p>
                </div>
              </div>

              {/* Order Summary */}
              <div className="bg-[#191C20] border border-[#25282D] rounded-lg p-6 mb-8">
                <h3 className="text-lg font-medium text-[#E8E8E5] mb-4">Order Summary</h3>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#85898E]">Subtotal</span>
                    <span className="text-[#E8E8E5]">${subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#85898E]">Shipping ({formData.shipping === 'express' ? 'Express' : 'Standard'})</span>
                    <span className="text-[#E8E8E5]">${shipping}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#85898E]">Tax (8%)</span>
                    <span className="text-[#E8E8E5]">${tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-[#25282D] pt-4 flex justify-between text-lg font-medium">
                    <span className="text-[#E8E8E5]">Total</span>
                    <span className="text-[#D4A853]">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <button type="button" onClick={() => setStep(2)} className="btn-secondary">
                  ← Back
                </button>
                <button type="submit" disabled={isSubmitting} className="btn-primary">
                  {isSubmitting ? 'Processing...' : 'Place Order'}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}