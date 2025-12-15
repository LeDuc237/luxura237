import { ShoppingCart, TrendingUp, Zap } from 'lucide-react';

interface FeaturedProductsProps {
  onAddToCart: () => void;
}

const featuredProducts = [
  {
    id: 1,
    name: 'Miroir LED Premium XL',
    description: 'Miroir de maquillage professionnel avec éclairage LED ajustable, parfait pour un maquillage impeccable',
    price: 149.99,
    originalPrice: 199.99,
    image: 'https://images.pexels.com/photos/6782567/pexels-photo-6782567.jpeg?auto=compress&cs=tinysrgb&w=1000',
    discount: '-25%',
    features: ['LED Ajustable', 'Grossissement 10X', 'Rotation 360°']
  },
  {
    id: 2,
    name: 'Kit Éclairage LED Smart',
    description: 'Système d\'éclairage intelligent avec contrôle via smartphone et 16 millions de couleurs',
    price: 79.99,
    originalPrice: 119.99,
    image: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=1000',
    discount: '-33%',
    features: ['Contrôle App', '16M Couleurs', 'Voice Control']
  },
  {
    id: 3,
    name: 'Tablette Éducative Elite',
    description: 'Tablette premium pour enfants avec contrôle parental et contenu éducatif enrichi',
    price: 179.99,
    originalPrice: 249.99,
    image: 'https://images.pexels.com/photos/1092671/pexels-photo-1092671.jpeg?auto=compress&cs=tinysrgb&w=1000',
    discount: '-28%',
    features: ['Contrôle Parental', '128GB', 'Protection Chute']
  }
];

export default function FeaturedProducts({ onAddToCart }: FeaturedProductsProps) {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full mb-4">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">Offres Exclusives</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Produits en Vedette
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Profitez de nos meilleures offres sur une sélection de produits premium
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2"
            >
              <div className="absolute top-6 right-6 z-10 bg-red-500 text-white px-4 py-2 rounded-full font-bold shadow-lg">
                {product.discount}
              </div>

              <div className="relative h-72 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-amber-600 transition-colors">
                  {product.name}
                </h3>

                <p className="text-gray-600 mb-4 line-clamp-2">
                  {product.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {product.features.map((feature, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center space-x-1 bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-xs font-medium"
                    >
                      <Zap className="w-3 h-3" />
                      <span>{feature}</span>
                    </span>
                  ))}
                </div>

                <div className="flex items-end justify-between mb-6">
                  <div>
                    <div className="text-sm text-gray-500 line-through mb-1">
                      {product.originalPrice.toFixed(2)}€
                    </div>
                    <div className="text-3xl font-bold text-amber-600">
                      {product.price.toFixed(2)}€
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-green-600 font-semibold">
                      Économisez {(product.originalPrice - product.price).toFixed(2)}€
                    </div>
                  </div>
                </div>

                <button
                  onClick={onAddToCart}
                  className="w-full bg-gradient-to-r from-amber-600 to-amber-700 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Ajouter au Panier</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-amber-600 to-amber-700 rounded-3xl p-12 text-center text-white shadow-2xl">
          <h3 className="text-3xl font-bold mb-4">
            Offre Spéciale du Moment
          </h3>
          <p className="text-xl mb-6 text-amber-50">
            Bénéficiez de -20% supplémentaires sur votre première commande
          </p>
          <div className="inline-flex items-center bg-white text-amber-700 px-8 py-3 rounded-full font-bold text-lg">
            Code: LUXURA20
          </div>
        </div>
      </div>
    </section>
  );
}
