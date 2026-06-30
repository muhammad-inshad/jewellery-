import { useState, useEffect } from 'react';
import { Search, User, Heart, ShoppingBag, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#hero', label: 'Home' },
    { href: '#collections', label: 'Collections' },
    { href: '#products', label: 'Products' },
    { href: '#promo', label: 'Promo' },
    { href: '#testimonials', label: 'Testimonials' },
    { href: '#gallery', label: 'Gallery' },
  ];

  return (
    <header className={`fixed top-0 w-full z-50 py-6 px-8 flex items-center justify-between transition-all duration-300 group ${isScrolled ? 'bg-white shadow-md' : 'bg-transparent hover:bg-white hover:shadow-sm'}`}>
      {/* Left Menu / Mobile */}
      <div className="flex items-center gap-6">
        <button 
          className="text-gray-dark hover:text-gold transition-soft lg:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
        <button className="hidden md:block text-gray-dark hover:text-gold transition-soft">
          <Search className="w-5 h-5" />
        </button>
      </div>

      {/* Logo */}
      <div className="text-center">
        <a href="/" className="font-serif text-3xl font-bold tracking-widest text-gray-dark uppercase group-hover:text-black transition-soft">
          Aura
        </a>
      </div>

      {/* Right Icons */}
      <div className="flex items-center gap-6">
        <nav className="hidden lg:flex gap-8">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-gold transition-soft">
              {link.label}
            </a>
          ))}
        </nav>
        <button className="hidden md:block text-gray-dark hover:text-gold transition-soft">
          <User className="w-5 h-5" />
        </button>
        
        <button className="text-gray-dark hover:text-gold transition-soft">
          <Heart className="w-5 h-5" />
        </button>
        <button className="text-gray-dark hover:text-gold transition-soft relative">
          <ShoppingBag className="w-5 h-5" />
          <span className="absolute -top-1 -right-2 bg-gold text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md py-4 px-8 flex flex-col gap-4 lg:hidden">
          {navLinks.map((link) => (
            <a 
              key={link.href} 
              href={link.href} 
              className="text-gray-dark hover:text-gold transition-soft py-2 border-b border-gray-100 last:border-0"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
