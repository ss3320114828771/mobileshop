"use client";

import { useState } from "react";
import Image from "next/image";
import { Search, Filter, Star, ShoppingCart, Heart } from "lucide-react";

const products = [
  { id: 1, name: "iPhone 14 Pro Max", price: "$1,199", category: "Smartphones", rating: 4.8, image: "/n1.jpeg" },
  { id: 2, name: "Samsung S23 Ultra", price: "$1,099", category: "Smartphones", rating: 4.7, image: "/n2.jpeg" },
  { id: 3, name: "Google Pixel 7 Pro", price: "$899", category: "Smartphones", rating: 4.6, image: "/n3.jpeg" },
  { id: 4, name: "OnePlus 11", price: "$699", category: "Smartphones", rating: 4.5, image: "/n4.jpeg" },
  { id: 5, name: "Xiaomi 13 Pro", price: "$799", category: "Smartphones", rating: 4.6, image: "/n5.jpeg" },
];

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
              Our Products
            </span>
          </h1>
          <p className="text-gray-400 text-lg">
            Browse our collection of premium mobile phones
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 transition-colors"
            />
          </div>
          <button className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl text-white font-medium flex items-center justify-center space-x-2">
            <Filter className="w-5 h-5" />
            <span>Filter</span>
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden hover:scale-105 transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative m-[2px] bg-gray-900 rounded-2xl p-4">
                <div className="relative h-48 mb-4 overflow-hidden rounded-xl">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                <h3 className="text-white font-semibold mb-2">{product.name}</h3>
                
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xl font-bold text-gradient">
                    {product.price}
                  </span>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-white text-sm ml-1">{product.rating}</span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 text-white py-2 rounded-lg text-sm font-medium hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300 flex items-center justify-center">
                    <ShoppingCart className="w-4 h-4 mr-1" />
                    Add to Cart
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
    </div>
  );
}