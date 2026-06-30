const categories = [
  { id: 1, name: 'Rings', image: '/images/cat_rings.png' },
  { id: 2, name: 'Necklaces', image: '/images/cat_necklaces.png' },
  { id: 3, name: 'Earrings', image: '/images/cat_earrings.png' },
  { id: 4, name: 'Bracelets', image: '/images/cat_bracelets.png' },
];

export default function FeaturedCollections() {
  return (
    <section id="collections" className="py-24 px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-serif text-gray-dark">Shop by Category</h2>
        <div className="w-16 h-[1px] bg-gold mx-auto mt-6"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {categories.map((cat) => (
          <div key={cat.id} className="group cursor-pointer">
            <div className="relative overflow-hidden aspect-[3/4] mb-4 bg-gray-light">
              <img 
                src={cat.image} 
                alt={cat.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-serif text-gray-dark group-hover:text-gold transition-soft">{cat.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
