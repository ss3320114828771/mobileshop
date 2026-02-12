import Image from "next/image";
import Link from "next/link";
import { Star, ShoppingCart, Heart } from "lucide-react";

const products = [
  {
    id: 1,
    name: "iPhone 14 Pro Max",
    price: "$1,199",
    rating: 4.8,
    image: "/n1.jpeg",
    colors: ["#FF6B6B", "#4ECDC4", "#45B7D1"],
  },
  {
    id: 2,
    name: "Samsung S23 Ultra",
    price: "$1,099",
    rating: 4.7,
    image: "/n2.jpeg",
    colors: ["#A8E6CF", "#FFD3B6", "#FFAAA5"],
  },
  {
    id: 3,
    name: "Google Pixel 7 Pro",
    price: "$899",
    rating: 4.6,
    image: "/n3.jpeg",
    colors: ["#FF8C8C", "#FFD966", "#B5EAD7"],
  },
  {
    id: 4,
    name: "OnePlus 11",
    price: "$699",
    rating: 4.5,
    image: "/n4.jpeg",
    colors: ["#C7CEEA", "#FFB7B2", "#FFDAC1"],
  },
  {
    id: 5,
    name: "Xiaomi 13 Pro",
    price: "$799",
    rating: 4.6,
    image: "/n5.jpeg",
    colors: ["#E2F0CB", "#B5EAD7", "#FF9AA2"],
  },
];

const FeaturedProducts = () => {
  return (
    <section className="relative py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
              Featured Products
            </span>
          </h2>
          <p className="text-gray-400 text-lg">
            Discover our hand-picked selection of premium smartphones
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden hover:scale-105 transition-all duration-500 card-3d"
            >
              {/* Multi-colored border */}
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative m-[2px] bg-gray-900 rounded-2xl p-4">
                {/* Image container */}
                <div className="relative h-40 mb-4 overflow-hidden rounded-xl">
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-20 transition-opacity" />
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Color options */}
                <div className="flex space-x-2 mb-3">
                  {product.colors.map((color, i) => (
                    <div
                      key={i}
                      className="w-4 h-4 rounded-full border-2 border-white/20"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>

                {/* Product info */}
                <h3 className="text-white font-semibold text-sm mb-1 line-clamp-1">
                  {product.name}
                </h3>
                
                <div className="flex items-center justify-between mb-3">
                  <span className="text-lg font-bold text-gradient">
                    {product.price}
                  </span>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-white text-sm ml-1">{product.rating}</span>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex space-x-2">
                  <button className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 text-white py-2 rounded-lg text-sm font-medium hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300 flex items-center justify-center">
                    <ShoppingCart className="w-4 h-4 mr-1" />
                    Add
                  </button>
                  <button className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                    <Heart className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;