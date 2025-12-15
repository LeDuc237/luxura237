import { ShoppingBag, Menu, X, Sparkles } from 'lucide-react';
import { useState } from 'react';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import CategorySection from './components/CategorySection';
import FeaturedProducts from './components/FeaturedProducts';
import Footer from './components/Footer';
import Cart from './components/Cart';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<number>(0);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-8 h-8 text-amber-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-amber-800 bg-clip-text text-transparent">
                LUXURA237
              </span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                Accueil
              </button>
              <button onClick={() => scrollToSection('categories')} className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                Catégories
              </button>
              <button onClick={() => scrollToSection('products')} className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                Produits
              </button>
              <button onClick={() => scrollToSection('featured')} className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                Tendances
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                Contact
              </button>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-gray-700 hover:text-amber-600 transition-colors"
              >
                <ShoppingBag className="w-6 h-6" />
                {cartItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartItems}
                  </span>
                )}
              </button>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 text-gray-700 hover:text-amber-600 transition-colors"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {isMenuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition-colors rounded-lg">
                Accueil
              </button>
              <button onClick={() => scrollToSection('categories')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition-colors rounded-lg">
                Catégories
              </button>
              <button onClick={() => scrollToSection('products')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition-colors rounded-lg">
                Produits
              </button>
              <button onClick={() => scrollToSection('featured')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition-colors rounded-lg">
                Tendances
              </button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition-colors rounded-lg">
                Contact
              </button>
            </div>
          )}
        </div>
      </nav>

      <div id="home">
        <Hero />
      </div>

      <div id="categories">
        <CategorySection />
      </div>

      <div id="products">
        <ProductGrid onAddToCart={() => setCartItems(prev => prev + 1)} />
      </div>

      <div id="featured">
        <FeaturedProducts onAddToCart={() => setCartItems(prev => prev + 1)} />
      </div>

      <div id="contact">
        <Footer />
      </div>

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        itemCount={cartItems}
      />
    </div>
  );
}

export default App;
