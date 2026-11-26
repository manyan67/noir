import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../store/store';
import { products } from '../data/products';
import { Heart, Minus, Plus, ArrowLeft } from 'lucide-react';

export function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const addItem = useStore((state) => state.cart.addItem);
  const isInWishlist = useStore((state) => state.wishlist.isInWishlist);
  const toggleItem = useStore((state) => state.wishlist.toggleItem);
  const [quantity, setQuantity] = useState(1);

  const product = products.find((p) => p.id === id);
  
  if (!product) {
    return (
      <div className="container mx-auto px-6 py-12">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[#85898E] hover:text-[#E8E8E5] mb-8"
        >
          <ArrowLeft size={20} /> Back
        </button>
        <div className="text-center py-16">
          <h1 className="text-2xl text-[#E8E8E5] mb-4">Product Not Found</h1>
          <button onClick={() => navigate('/catalog')} className="btn-primary">
            Browse Catalog
          </button>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="container mx-auto px-6 py-12">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-[#85898E] hover:text-[#E8E8E5] mb-8"
      >
        <ArrowLeft size={20} /> Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Product Images */}
        <div>
          <div className="bg-[#191C20] rounded-lg overflow-hidden mb-6 border border-[#25282D]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-96 object-cover"
            />
          </div>
          {/* Thumbnails */}
          <div className="grid grid-cols-4 gap-2">
            {[0, 1, 2, 3].map((index) => (
              <button
                key={index}
                className="rounded-lg border overflow-hidden border-[#25282D]"
              >
                <img
                  src={product.image}
                  alt={`View ${index + 1}`}
                  className="w-full h-20 object-cover opacity-70 hover:opacity-100"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div>
          <h1 className="text-3xl font-medium text-[#E8E8E5] mb-2">{product.name}</h1>
          <p className="text-2xl text-[#D4A853] mb-4">${product.price}</p>
          <p className="text-sm text-[#A1A4A8] mb-6">{product.description}</p>

          <div className="space-y-4 mb-8">
            <div className="flex justify-between py-2 border-b border-[#25282D]">
              <span className="text-[#85898E] text-sm">Material</span>
              <span className="text-[#E8E8E5] text-sm">{product.material}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-[#25282D]">
              <span className="text-[#85898E] text-sm">Lens Type</span>
              <span className="text-[#E8E8E5] text-sm">{product.lensType}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-[#25282D]">
              <span className="text-[#85898E] text-sm">Color</span>
              <span className="text-[#E8E8E5] text-sm flex items-center gap-2">
                <div
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: product.color }}
                />
                {product.color === '#0D0D0D' ? 'Black' : product.color === '#2A2A2A' ? 'Dark Gray' : product.color === '#5B5B5B' ? 'Gray' : product.color === '#C0C0C0' ? 'Silver' : product.color === '#3D3D3D' ? 'Graphite' : 'Custom'}
              </span>
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border border-[#25282D] rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-2 text-[#85898E] hover:text-[#E8E8E5]"
              >
                <Minus size={16} />
              </button>
              <span className="px-4 text-[#E8E8E5]">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-2 text-[#85898E] hover:text-[#E8E8E5]"
              >
                <Plus size={16} />
              </button>
            </div>
            <span className={`text-sm ${product.availability ? 'text-[#D4A853]' : 'text-[#85898E]'}`}>
              {product.availability ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => addItem({ ...product, quantity })}
              className="btn-primary flex-1"
              disabled={!product.availability}
            >
              <span>ADD TO BAG</span>
            </button>
            <button
              onClick={() => toggleItem(product.id)}
              className={`btn-secondary ${isInWishlist ? 'text-[#D4A853}' : ''}`}
            >
              <Heart size={20} fill={isInWishlist ? '#D4A853' : 'none'} className={isInWishlist ? 'text-[#D4A853]' : ''} />
              {isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
            </button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mb-16">
        <h2 className="text-2xl font-medium text-[#E8E8E5] mb-8">You Might Also Like</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((relatedProduct) => (
            <div
              key={relatedProduct.id}
              className="bg-[#191C20] rounded-lg p-4 shadow-lg border border-[#25282D]"
            >
              <button
                onClick={() => navigate(`/product/${relatedProduct.id}`)}
                className="block w-full text-left"
              >
                <img
                  src={relatedProduct.image}
                  alt={relatedProduct.name}
                  className="w-full h-40 object-cover rounded-lg mb-4"
                />
                <h3 className="font-medium text-sm mb-1">{relatedProduct.name}</h3>
                <p className="text-sm text-[#85898E]">${relatedProduct.price}</p>
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}