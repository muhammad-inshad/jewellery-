const images = [
  '/images/gallery_1.png',
  '/images/cat_rings.png',
  '/images/cat_necklaces.png',
  '/images/cat_earrings.png',
  '/images/gallery_5.png',
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-4 max-w-full overflow-hidden">
      <div className="text-center mb-12">
        <h2 className="text-xl md:text-2xl font-serif text-gray-dark mb-2">Follow Us on Instagram</h2>
        <p className="text-gray-dark/60 font-sans tracking-widest uppercase text-xs">@AuraJewellery</p>
      </div>
      
      <div className="flex flex-nowrap overflow-x-auto gap-4 snap-x snap-mandatory pb-4 hide-scrollbar">
        {images.map((src, i) => (
          <div key={i} className="flex-none w-64 md:w-80 aspect-square snap-center group cursor-pointer relative">
            <img src={src} alt="Aura Jewellery gold and diamond collection" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-white font-sans text-sm tracking-widest uppercase border-b border-white pb-1">Shop Look</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
