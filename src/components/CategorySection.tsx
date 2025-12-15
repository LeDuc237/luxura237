import { ScanFace, Lightbulb, Baby, Home, Sparkles, Gift } from 'lucide-react';

const categories = [
  {
    icon: ScanFace,
    title: 'Miroirs Lumineux',
    description: 'Élégance et fonctionnalité',
    image: 'https://images.pexels.com/photos/6782567/pexels-photo-6782567.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: 'from-amber-400 to-amber-600'
  },
  {
    icon: Lightbulb,
    title: 'Éclairage LED',
    description: 'Ambiance moderne',
    image: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: 'from-yellow-400 to-orange-600'
  },
  {
    icon: Baby,
    title: 'Tablettes Enfants',
    description: 'Éducation et divertissement',
    image: 'https://images.pexels.com/photos/1092671/pexels-photo-1092671.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: 'from-blue-400 to-cyan-600'
  },
  {
    icon: Home,
    title: 'Décoration',
    description: 'Style et confort',
    image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: 'from-green-400 to-emerald-600'
  },
  {
    icon: Gift,
    title: 'Gobelets & Stands',
    description: 'Design innovant',
    image: 'https://images.pexels.com/photos/6347888/pexels-photo-6347888.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: 'from-pink-400 to-rose-600'
  },
  {
    icon: Sparkles,
    title: 'Nouveautés',
    description: 'Dernières tendances',
    image: 'https://images.pexels.com/photos/1174746/pexels-photo-1174746.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: 'from-purple-400 to-pink-600'
  }
];

export default function CategorySection() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Nos Catégories
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explorez notre gamme complète de produits premium pour votre maison
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:-translate-y-2"
              >
                <div className="absolute inset-0">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                </div>

                <div className="relative p-8 h-80 flex flex-col justify-end">
                  <div className={`inline-flex w-14 h-14 rounded-full bg-gradient-to-r ${category.color} items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
                    {category.title}
                  </h3>

                  <p className="text-gray-200 text-sm mb-4">
                    {category.description}
                  </p>

                  <div className="flex items-center text-amber-300 font-medium group-hover:translate-x-2 transition-transform">
                    <span className="text-sm">Explorer</span>
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
