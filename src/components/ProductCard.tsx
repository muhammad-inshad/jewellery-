import { Heart } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group cursor-pointer">
      {/* Image Container */}
      <div className="relative aspect-[4/5] bg-gray-light overflow-hidden mb-4 shadow-soft">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Overlay Buttons */}
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button className="bg-white p-2 rounded-full text-gray-dark hover:text-gold shadow-sm transition-soft">
            <Heart className="w-5 h-5" />
          </button>
        </div>

        <div className="absolute bottom-0 left-0 w-full translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out">
          <button className="w-full bg-black/80 text-white py-4 text-sm tracking-widest uppercase hover:bg-gold transition-soft">
            Add to Cart
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="text-center">
        <h3 className="text-sm font-sans text-gray-dark mb-2">{product.name}</h3>
        <p className="text-gold font-serif">${product.price.toLocaleString()}</p>
      </div>
    </div>
  );
}
