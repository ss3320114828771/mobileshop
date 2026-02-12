import Link from "next/link";
import { ArrowRight, Sparkles, Shield, Truck } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-pink-900/30 to-blue-900/30 animate-gradient" />
        
        {/* 3D rotating circles */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="relative w-[500px] h-[500px] animate-spin-slow">
            <div className="absolute top-0 left-1/2 w-32 h-32 bg-pink-500 rounded-full blur-3xl opacity-30" />
            <div className="absolute bottom-0 right-1/2 w-32 h-32 bg-purple-500 rounded-full blur-3xl opacity-30" />
            <div className="absolute top-1/2 right-0 w-32 h-32 bg-blue-500 rounded-full blur-3xl opacity-30" />
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full glass-effect mb-8 animate-float">
            <Sparkles className="w-4 h-4 text-yellow-400 mr-2" />
            <span className="text-sm font-medium text-white">
              Premium Mobile Phones
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6">
            <span className="text-gradient block mb-2">
              Hafiz Sajid
            </span>
            <span className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 bg-clip-text text-transparent block">
              Mobile Shop
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Discover the latest smartphones with unbeatable prices. 
            Quality assured, warranty included, and exceptional customer service.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              href="/products"
              className="group relative px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              <span className="relative flex items-center text-white font-semibold">
                Shop Now
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            
            <Link
              href="/about"
              className="px-8 py-4 glass-effect rounded-full text-white font-semibold hover:bg-white/20 transition-colors"
            >
              Learn More
            </Link>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { icon: Shield, title: "Genuine Products", desc: "100% authentic" },
              { icon: Truck, title: "Free Shipping", desc: "On orders over $50" },
              { icon: Sparkles, title: "Best Prices", desc: "Price match guarantee" },
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="glass-effect rounded-2xl p-6 hover:scale-105 transition-transform duration-300"
                >
                  <Icon className="w-8 h-8 text-pink-400 mb-3 mx-auto" />
                  <h3 className="text-white font-semibold mb-1">{feature.title}</h3>
                  <p className="text-gray-400 text-sm">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;