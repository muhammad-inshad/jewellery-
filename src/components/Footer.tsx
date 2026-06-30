export default function Footer() {
  return (
    <footer className="bg-black text-white pt-24 pb-12 px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        
        {/* Brand */}
        <div className="col-span-1 md:col-span-1">
          <h2 className="font-serif text-3xl tracking-widest uppercase mb-6 text-white">Aura</h2>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Crafting timeless elegance and preserving memories through exquisite jewellery. 
            Designed with passion, worn with pride.
          </p>
        </div>

        {/* Shop */}
        <div>
          <h4 className="font-sans uppercase tracking-widest text-xs font-bold mb-6 text-white">Shop</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-gold transition-soft">All Jewellery</a></li>
            <li><a href="#" className="hover:text-gold transition-soft">Engagement Rings</a></li>
            <li><a href="#" className="hover:text-gold transition-soft">Wedding Bands</a></li>
            <li><a href="#" className="hover:text-gold transition-soft">Fine Watches</a></li>
            <li><a href="#" className="hover:text-gold transition-soft">Gifts</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="font-sans uppercase tracking-widest text-xs font-bold mb-6 text-white">Support</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-gold transition-soft">Customer Care</a></li>
            <li><a href="#" className="hover:text-gold transition-soft">Ring Size Guide</a></li>
            <li><a href="#" className="hover:text-gold transition-soft">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-gold transition-soft">Jewellery Care</a></li>
            <li><a href="#" className="hover:text-gold transition-soft">Contact Us</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-sans uppercase tracking-widest text-xs font-bold mb-6 text-white">Newsletter</h4>
          <p className="text-gray-400 text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
          <div className="flex border-b border-gray-600 focus-within:border-gold transition-soft">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="bg-transparent text-sm w-full py-2 outline-none text-white placeholder-gray-500"
            />
            <button className="text-gold uppercase tracking-widest text-xs font-bold px-2 hover:text-white transition-soft">
              Subscribe
            </button>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
        <p>&copy; {new Date().getFullYear()} Aura Jewellery. All Rights Reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-soft">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-soft">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
