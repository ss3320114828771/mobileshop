import Link from "next/link";
import { Smartphone, Tablet, Watch, Headphones, Gamepad, Camera } from "lucide-react";

const categories = [
  { name: "Smartphones", icon: Smartphone, color: "from-pink-500 to-rose-500", count: "24+" },
  { name: "Tablets", icon: Tablet, color: "from-purple-500 to-indigo-500", count: "12+" },
  { name: "Smart Watches", icon: Watch, color: "from-cyan-500 to-blue-500", count: "18+" },
  { name: "Audio", icon: Headphones, color: "from-green-500 to-emerald-500", count: "30+" },
  { name: "Gaming", icon: Gamepad, color: "from-orange-500 to-red-500", count: "15+" },
  { name: "Cameras", icon: Camera, color: "from-yellow-500 to-amber-500", count: "8+" },
];

const Categories = () => {
  return (
    <section className="relative py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Shop by Category
            </span>
          </h2>
          <p className="text-gray-400 text-lg">
            Explore our wide range of products
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Link
                key={index}
                href={`/products?category=${category.name.toLowerCase()}`}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
                
                <div className="relative glass-effect rounded-2xl p-6 hover:scale-105 transition-all duration-300">
                  <div className={`w-16 h-16 mx-auto mb-3 rounded-xl bg-gradient-to-r ${category.color} p-4`}>
                    <Icon className="w-full h-full text-white" />
                  </div>
                  <h3 className="text-white font-semibold text-sm text-center mb-1">
                    {category.name}
                  </h3>
                  <p className="text-gray-400 text-xs text-center">
                    {category.count} items
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;