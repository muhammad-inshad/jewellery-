export default function PromoBanner() {
  return (
    <section id="promo" className="relative h-[70vh] w-full flex items-center justify-center mt-24">
      {/* Background Image */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-fixed opacity-90"
        style={{ backgroundImage: 'url(/images/promo.png)' }}
      ></div>
      
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-8 max-w-2xl bg-black/20 p-12 backdrop-blur-sm border border-white/20">
        <h2 className="text-4xl md:text-5xl font-serif mb-6">The Wedding Collection</h2>
        <p className="font-sans font-light mb-8 text-lg tracking-wide">
          Celebrate your forever with our meticulously crafted engagement rings and wedding bands.
        </p>
        <button className="bg-white text-gray-dark px-10 py-4 uppercase tracking-widest text-sm hover:bg-gold hover:text-white transition-soft">
          Explore Collection
        </button>
      </div>
    </section>
  );
}
