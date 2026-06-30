export default function Hero() {
  return (
    <section id="hero" className="relative h-screen w-full bg-beige overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center opacity-90"
        style={{ backgroundImage: 'url(/images/hero.png)' }}
      ></div>
      
      {/* Overlay to ensure text readability if needed */}
      <div className="absolute inset-0 bg-black/10"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-3xl flex flex-col items-center">
        <span className="uppercase tracking-[0.3em] text-sm mb-4">New Collection</span>
        <h1 className="text-5xl md:text-7xl font-serif font-light mb-8 leading-tight">Discover Luxury Gold & Diamond Jewellery  </h1>
        <p className="text-gray-300 text-lg md:text-xl mb-8 max-w-2xl mx-auto">Experience the timeless beauty of our gold, diamond, and silver collections. Handcrafted with precision and elegance.</p>
        <a href="#shop" className="bg-white text-gray-dark px-10 py-4 uppercase tracking-widest text-sm hover:bg-gold hover:text-white transition-soft">
          Discover Now
        </a>
      </div>
    </section>
  );
}
