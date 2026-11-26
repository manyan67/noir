import { useState } from 'react';
import { User, LogOut } from 'lucide-react';
import { useStore } from '../store/store';

export function AccountPage() {
  const user = useStore((state) => state.user);
  const wishlistCount = useStore((state) => state.wishlist.getWishlistCount());
  const [registerMode, setRegisterMode] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!registerMode) {
      if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        setError('Please enter a valid email address.');
        return;
      }
      user.login(form.name || 'Demo User', form.email);
      return;
    }
    if (!form.name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.password.length < 4) {
      setError('Password must be at least 4 characters (demo).');
      return;
    }
    user.login(form.name, form.email);
    setRegisterMode(false);
  };

  if (!user.isAuthenticated) {
    return (
      <div className="container mx-auto px-6 py-12 max-w-md">
        <div className="text-center py-12">
          <div className="w-14 h-14 bg-[#25282D] rounded-full flex items-center justify-center mx-auto mb-6">
            <User size={24} className="text-[#D4A853]" />
          </div>
          <h1 className="text-3xl font-medium text-[#E8E8E5] mb-2">
            {registerMode ? 'CREATE ACCOUNT' : 'SIGN IN'}
          </h1>
          <p className="text-sm text-[#A1A4A8] mb-8">
            {registerMode
              ? 'Join the NOIR atelier for exclusive access.'
              : 'Welcome back. Sign in to access your account.'}
          </p>

          <form onSubmit={handleAuth} className="space-y-4 text-left">
            {registerMode && (
              <div>
                <label className="block text-sm text-[#A1A4A8] mb-2">Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-[#191C20] border border-[#25282D] rounded-lg px-4 py-3 text-[#E8E8E5] placeholder-[#85898E] focus:outline-none focus:border-[#D4A853]"
                  placeholder="John Smith"
                />
              </div>
            )}
            <div>
              <label className="block text-sm text-[#A1A4A8] mb-2">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-[#191C20] border border-[#25282D] rounded-lg px-4 py-3 text-[#E8E8E5] placeholder-[#85898E] focus:outline-none focus:border-[#D4A853]"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label className="block text-sm text-[#A1A4A8] mb-2">Password</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full bg-[#191C20] border border-[#25282D] rounded-lg px-4 py-3 text-[#E8E8E5] placeholder-[#85898E] focus:outline-none focus:border-[#D4A853]"
                placeholder="••••••••"
              />
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <button type="submit" className="btn-primary w-full">
              {registerMode ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 text-sm text-[#85898E]">
            {registerMode ? (
              <span>
                Already have an account?{' '}
                <button onClick={() => setRegisterMode(false)} className="text-[#D4A853] hover:underline">
                  Sign in
                </button>
              </span>
            ) : (
              <span>
                New to NOIR?{' '}
                <button onClick={() => setRegisterMode(true)} className="text-[#D4A853] hover:underline">
                  Create an account
                </button>
              </span>
            )}
          </div>

          <p className="mt-8 text-xs text-[#85898E]">
            Demonstration account — no real authentication is performed.
          </p>
        </div>
      </div>
    );
  }

  const orders = [
    { date: '2026-06-15', items: 'NOIR CLASSIC', status: 'Delivered', total: '$280.00' },
    { date: '2026-05-20', items: 'NOIR ONE', status: 'Delivered', total: '$320.00' },
    { date: '2026-04-10', items: 'NOIR EDGE', status: 'Shipped', total: '$350.00' },
  ];

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <div className="bg-[#191C20] rounded-xl p-8 border border-[#25282D] mb-8">
          {/* Profile */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-[#25282D] rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="font-['Cormorant_Garamond'] text-2xl text-[#E8E8E5]">
                {user.name.charAt(0) || 'N'}
              </span>
            </div>
            <div className="flex-1">
              <h2 className="font-medium text-lg text-[#E8E8E5]">{user.name}</h2>
              <p className="text-sm text-[#A1A4A8]">{user.email}</p>
            </div>
            <button
              onClick={() => user.logout()}
              className="btn-secondary text-sm flex items-center gap-2"
            >
              <LogOut size={16} /> Log out
            </button>
          </div>

          {/* Order History */}
          <div>
            <h3 className="text-xl font-medium text-[#E8E8E5] mb-6">Order History</h3>
            <div className="space-y-4">
              {orders.map((order, i) => (
                <div key={i} className="bg-[#25282D] rounded-lg p-4 border border-[#25282D]">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-[#85898E]">{order.date}</span>
                    <span className={`text-xs rounded px-2 py-1 capitalize ${order.status === 'Delivered' ? 'bg-[#D4A853]/20 text-[#D4A853]' : 'bg-[#D4A853]/10 text-[#D4A853] text-xs capitalize'}`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-sm text-[#A1A4A8] mb-2">{order.items}</p>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#A1A4A8]">Total</span>
                    <span className="text-[#E8E8E5]">{order.total}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Wishlist Summary */}
          <div className="mt-8 pt-8 border-t border-[#25282D]">
            <h3 className="text-xl font-medium text-[#E8E8E5] mb-4">Wishlist</h3>
            <p className="text-sm text-[#A1A4A8] mb-4">
              {wishlistCount} item{wishlistCount === 1 ? '' : 's'} saved
            </p>
            <button
              onClick={() => window.location.assign('/wishlist')}
              className="btn-secondary text-sm"
            >
              View Wishlist
            </button>
          </div>
        </div>

        <p className="text-xs text-[#85898E] text-center">
          Demonstration account — data is stored locally in your browser.
        </p>
      </div>
    </div>
  );
}