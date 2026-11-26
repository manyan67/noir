import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/store';
import { X, Minus, Plus } from 'lucide-react';

export function CartPage() {
  const navigate = useNavigate();
  const cartItems = useStore((state) => state.cart.items);
  const removeItem = useStore((state) => state.cart.removeItem);
  const updateQuantity = useStore((state) => state.cart.updateQuantity);
  const clearCart = useStore((state) => state.cart.clearCart);

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);
  const shipping = subtotal > 0 ? 25 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    navigate('/checkout');
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-medium text-[#E8E8E5] mb-8">YOUR BAG</h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-16">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-[#85898E] mx-auto mb-4">
            <path d="M6 6L3 14L13 14L17 6M3 6H21M6 6L5 3H2L3 6M13 14L17 6M13 14H21M13 14L9 20H17"/>
          </svg>
          <p className="text-[#85898E] mb-4">Your bag is empty</p>
          <button onClick={() => navigate('/catalog')} className="btn-primary">
            Browse Collection
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="bg-[#191C20] rounded-lg p-6 border border-[#25282D]">
                <div className="flex gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-medium text-lg mb-1">{item.name}</h3>
                    <p className="text-sm text-[#85898E] mb-2">${item.price}</p>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center border border-[#25282D] rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, (item.quantity || 1) - 1)}
                          className="p-1 text-[#85898E] hover:text-[#E8E8E5]"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="px-3 text-[#E8E8E5]">{item.quantity || 1}</span>
                        <button
                          onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)}
                          className="p-1 text-[#85898E] hover:text-[#E8E8E5]"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-sm text-[#85898E] hover:text-[#D4A853] flex items-center gap-1"
                      >
                        <X size={14} /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="bg-[#191C20] rounded-lg p-6 border border-[#25282D] h-fit">
            <h2 className="text-xl font-medium text-[#E8E8E5] mb-6">Order Summary</h2>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-[#85898E]">Subtotal</span>
                <span className="text-[#E8E8E5]">${subtotal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#85898E]">Shipping</span>
                <span className="text-[#E8E8E5]">${shipping}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#85898E]">Tax (8%)</span>
                <span className="text-[#E8E8E5]">${tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-[#25282D] pt-4 flex justify-between">
                <span className="text-[#E8E8E5] font-medium">Total</span>
                <span className="text-[#E8E8E5] font-medium text-xl">${total.toFixed(2)}</span>
              </div>
            </div>
            <button onClick={handleCheckout} className="btn-primary w-full mb-4">
              Checkout
            </button>
            <button onClick={clearCart} className="btn-secondary w-full text-sm">
              Clear Bag
            </button>
          </div>
        </div>
      )}
    </div>
  );
}