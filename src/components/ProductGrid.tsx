import ProductCard from './ProductCard';

const bestSellers = [
  { id: '1', name: 'Diamond Solitaire Ring', price: 2450, image: '/images/product_ring.png' },
  { id: '2', name: 'Pearl Drop Earrings', price: 850, image: '/images/pearl_earrings.png' },
  { id: '3', name: 'Gold Chain Bracelet', price: 1200, image: '/images/gold_bracelet.png' },
  { id: '4', name: 'Sapphire Pendant', price: 1800, image: '/images/sapphire_pendant.png' },
];

export default function ProductGrid() {
  return (
    <section id="products" className="py-24 px-8 max-w-7xl mx-auto bg-gray-light/30">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-serif text-gray-dark">Best Sellers</h2>
        <div className="w-16 h-[1px] bg-gold mx-auto mt-6"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {bestSellers.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      <div className="mt-16 text-center">
        <button className="border border-gray-dark text-gray-dark px-10 py-4 uppercase tracking-widest text-sm hover:bg-gray-dark hover:text-white transition-soft">
          View All Products
        </button>
      </div>
    </section>
  );
}
