import { Link, useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useStore } from '../store/store';
import { products } from '../data/products';

export function WishlistPage() {
  const navigate = useNavigate();
  const wishlistItems = useStore((state) => state.wishlist.items);
  const removeItem = useStore((state) => state.wishlist.removeItem);
  const toggleItem = useStore((state) => state.wishlist.toggleItem);
  const getWishlistCount = useStore((state) => state.wishlist.getWishlistCount);

  const handleMoveToCart = (productId: string) => {
    toggleItem(productId);
    navigate('/cart');
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <button onClick={() => navigate('/catalog')} className="mb-6 text-[#85898E] hover:text-[#E8E8E5]">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        Back to Catalog
      </button>

      <h1 className="text-3xl font-medium text-[#E8E8E5] mb-4">MY WISHLIST</h1>

      {getWishlistCount() === 0 ? (
        <div className="text-center py-16">
          <Heart size={48} className="text-[#85898E] mx-auto mb-4" />
          <p className="text-[#85898E] mb-4">Your wishlist is empty</p>
          <button onClick={() => navigate('/catalog')} className="btn-primary">Browse Collection</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {wishlistItems.map((productId) => {
            const product = products.find((p) => p.id === productId);
            return product ? (
              <div
                key={productId}
                className="bg-[#191C20] rounded-lg p-6 border border-[#25282D]"
              >
                <div className="flex justify-between items-start mb-4">
                  <Link to={`/product/${product.id}`} className="flex-1">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-40 object-cover rounded-lg mb-4"
                    />
                    <h3 className="font-medium text-lg mb-2">{product.name}</h3>
                    <p className="text-sm text-[#85898E]">${product.price}</p>
                  </Link>
                </div>
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => handleMoveToCart(productId)}
                    className="btn-primary flex-1 text-sm"
                  >
                    Move to Bag
                  </button>
                  <button
                    onClick={() => removeItem(productId)}
                    className="btn-secondary text-sm"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ) : null;
          })}
        </div>
      )}
    </div>
  );
}