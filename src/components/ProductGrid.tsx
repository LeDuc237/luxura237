import { ShoppingCart, Star, Heart } from 'lucide-react';
import { useState } from 'react';

interface ProductGridProps {
  onAddToCart: () => void;
}

const products = [
  {
    id: 1,
    name: 'Miroir LED Hollywood',
    category: 'Miroirs',
    price: 89.99,
    rating: 4.8,
    reviews: 156,
    image: 'https://images.pexels.com/photos/6782567/pexels-photo-6782567.jpeg?auto=compress&cs=tinysrgb&w=600',
    badge: 'Bestseller'
  },
  {
    id: 2,
    name: 'Lampe LED Moderne',
    category: 'Éclairage',
    price: 45.99,
    rating: 4.9,
    reviews: 203,
    image: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=600',
    badge: 'Nouveau'
  },
  {
    id: 3,
    name: 'Tablette Éducative Pro',
    category: 'Enfants',
    price: 129.99,
    rating: 4.7,
    reviews: 89,
    image: 'https://images.pexels.com/photos/1092671/pexels-photo-1092671.jpeg?auto=compress&cs=tinysrgb&w=600',
    badge: 'Top Vente'
  },
  {
    id: 4,
    name: 'Guirlande LED Décor',
    category: 'Décoration',
    price: 34.99,
    rating: 4.6,
    reviews: 124,
    image: 'https://images.pexels.com/photos/1174746/pexels-photo-1174746.jpeg?auto=compress&cs=tinysrgb&w=600',
    badge: ''
  },
  {
    id: 5,
    name: 'Gobelet LED Lumineux',
    category: 'Accessoires',
    price: 24.99,
    rating: 4.5,
    reviews: 78,
    image: 'https://images.pexels.com/photos/6347888/pexels-photo-6347888.jpeg?auto=compress&cs=tinysrgb&w=600',
    badge: 'Promo'
  },
  {
    id: 6,
    name: 'Miroir Portable LED',
    category: 'Miroirs',
    price: 39.99,
    rating: 4.8,
    reviews: 167,
    image: 'https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=600',
    badge: ''
  },
  {
    id: 7,
    name: 'Veilleuse LED Étoiles',
    category: 'Éclairage',
    price: 29.99,
    rating: 4.9,
    reviews: 234,
    image: 'https://images.pexels.com/photos/1405442/pexels-photo-1405442.jpeg?auto=compress&cs=tinysrgb&w=600',
    badge: 'Nouveau'
  },
  {
    id: 8,
    name: 'Support Téléphone LED',
    category: 'Accessoires',
    price: 19.99,
    rating: 4.4,
    reviews: 95,
    image: 'https://images.pexels.com/photos/4219861/pexels-photo-4219861.jpeg?auto=compress&cs=tinysrgb&w=600',
    badge: ''
  }
];

export default function ProductGrid({ onAddToCart }: ProductGridProps) {
  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFavorite = (productId: number) => {
    setFavorites(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Produits Populaires
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez nos articles les plus appréciés par nos clients
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2"
            >
              {product.badge && (
                <div className="absolute top-4 left-4 z-10 bg-amber-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {product.badge}
                </div>
              )}

              <button
                onClick={() => toggleFavorite(product.id)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform"
              >
                <Heart
                  className={`w-5 h-5 ${
                    favorites.includes(product.id)
                      ? 'fill-red-500 text-red-500'
                      : 'text-gray-400'
                  }`}
                />
              </button>

              <div className="relative h-64 overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>

              <div className="p-6">
                <div className="text-sm text-amber-600 font-medium mb-2">
                  {product.category}
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors">
                  {product.name}
                </h3>

                <div className="flex items-center mb-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating)
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-gray-600">
                    ({product.reviews})
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-gray-900">
                    {product.price.toFixed(2)}€
                  </div>

                  <button
                    onClick={onAddToCart}
                    className="bg-gradient-to-r from-amber-600 to-amber-700 text-white p-3 rounded-full hover:shadow-lg hover:scale-110 transition-all duration-300"
                  >
                    <ShoppingCart className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-amber-600 to-amber-700 text-white px-8 py-4 rounded-full font-medium text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
            Voir Tous les Produits
          </button>
        </div>
      </div>
    </section>
  );
}
