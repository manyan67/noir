import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
  };
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/product/${product.id}`} className="block">
      <div className="bg-[#191C20] rounded-lg shadow-lg border border-[#25282D] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-40 object-cover rounded-lg mb-4"
        />
        <div className="p-6">
          <h3 className="font-medium text-lg text-[#E8E8E5]">{product.name}</h3>
          <p className="text-sm text-[#85898E]">${product.price}</p>
        </div>
      </div>
    </Link>
  );
}