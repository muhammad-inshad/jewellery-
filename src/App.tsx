import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedCollections from './components/FeaturedCollections';
import ProductGrid from './components/ProductGrid';
import PromoBanner from './components/PromoBanner';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import FAQ from "./components/FAQ";

function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-gold selection:text-white font-sans text-gray-dark">
      <Navbar />
      <main>
        <Hero />
        <FeaturedCollections />
        <ProductGrid />
        <PromoBanner />
        <Testimonials />
        <Gallery />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;
