import Image from "next/image";
import { Award, Users, Star, TrendingUp } from "lucide-react";

export default function AboutPage() {
  const stats = [
    { icon: Users, value: "10K+", label: "Happy Customers", color: "from-pink-500 to-rose-500" },
    { icon: Award, value: "5+", label: "Years Experience", color: "from-purple-500 to-indigo-500" },
    { icon: Star, value: "4.8", label: "Customer Rating", color: "from-cyan-500 to-blue-500" },
    { icon: TrendingUp, value: "5000+", label: "Products Sold", color: "from-green-500 to-emerald-500" },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
              About Us
            </span>
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Your trusted partner for premium mobile phones since 2018
          </p>
        </div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 rounded-3xl blur-3xl opacity-20" />
            <div className="relative glass-effect rounded-3xl p-8">
              <h2 className="text-3xl font-bold text-white mb-6">
                Hafiz Sajid Syed
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                With over 5 years of experience in the mobile industry, we provide 
                the latest smartphones at the most competitive prices. Our commitment 
                to quality and customer satisfaction has made us a trusted name in 
                the community.
              </p>
              <div className="flex items-center space-x-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 border-2 border-white/20"
                    />
                  ))}
                </div>
                <span className="text-white">
                  <span className="font-bold">1000+</span> reviews
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="glass-effect rounded-2xl p-6 text-center hover:scale-105 transition-transform duration-300"
                >
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${stat.color} mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="glass-effect rounded-3xl p-8 hover:scale-105 transition-transform duration-300">
            <h3 className="text-2xl font-bold text-white mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              Our Mission
            </h3>
            <p className="text-gray-300 leading-relaxed">
              To provide authentic mobile phones at the best prices while ensuring 
              exceptional customer service and after-sales support. We believe in 
              building lasting relationships with our customers through trust and 
              transparency.
            </p>
          </div>

          <div className="glass-effect rounded-3xl p-8 hover:scale-105 transition-transform duration-300">
            <h3 className="text-2xl font-bold text-white mb-4 bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
              Our Vision
            </h3>
            <p className="text-gray-300 leading-relaxed">
              To become the leading mobile phone retailer in the region, known for 
              our innovative approach, customer-centric policies, and commitment to 
              bringing the latest technology to our customers at affordable prices.
            </p>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Why Choose Us
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "100% Authentic Products",
              description: "All our products are genuine and come with original warranty",
              color: "from-pink-500 to-rose-500"
            },
            {
              title: "Best Price Guarantee",
              description: "We match any genuine price offer from authorized dealers",
              color: "from-purple-500 to-indigo-500"
            },
            {
              title: "Fast & Free Shipping",
              description: "Free delivery on all orders above $50",
              color: "from-cyan-500 to-blue-500"
            },
            {
              title: "Secure Payments",
              description: "Multiple secure payment options available",
              color: "from-green-500 to-emerald-500"
            },
            {
              title: "24/7 Customer Support",
              description: "Round-the-clock assistance for all your queries",
              color: "from-yellow-500 to-amber-500"
            },
            {
              title: "Easy Returns",
              description: "Hassle-free returns within 7 days of delivery",
              color: "from-orange-500 to-red-500"
            }
          ].map((item, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 hover:scale-105 transition-all duration-500"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-100 rounded-2xl blur-xl transition-opacity duration-500`} />
              <div className="relative">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${item.color} p-3 mb-4`}>
                  <div className="w-full h-full bg-white/20 rounded-lg" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}