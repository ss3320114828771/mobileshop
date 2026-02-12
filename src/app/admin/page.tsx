"use client";

import { useState } from "react";
import { 
  Users, 
  Package, 
  ShoppingCart, 
  DollarSign, 
  TrendingUp, 
  TrendingDown,
  Smartphone,
  AlertCircle,
  CheckCircle,
  Clock,
  MoreVertical,
  Search,
  Filter,
  Download
} from "lucide-react";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const stats = [
    { 
      title: "Total Revenue", 
      value: "$45,231", 
      change: "+20.1%", 
      trend: "up",
      icon: DollarSign, 
      color: "from-green-500 to-emerald-500",
      bgColor: "from-green-500/20 to-emerald-500/20"
    },
    { 
      title: "Total Orders", 
      value: "1,234", 
      change: "+12.3%", 
      trend: "up",
      icon: ShoppingCart, 
      color: "from-blue-500 to-cyan-500",
      bgColor: "from-blue-500/20 to-cyan-500/20"
    },
    { 
      title: "Total Products", 
      value: "567", 
      change: "+8.2%", 
      trend: "up",
      icon: Package, 
      color: "from-purple-500 to-pink-500",
      bgColor: "from-purple-500/20 to-pink-500/20"
    },
    { 
      title: "Total Customers", 
      value: "2,845", 
      change: "-3.1%", 
      trend: "down",
      icon: Users, 
      color: "from-orange-500 to-red-500",
      bgColor: "from-orange-500/20 to-red-500/20"
    },
  ];

  const recentOrders = [
    { id: "#ORD001", customer: "John Doe", product: "iPhone 14 Pro Max", amount: "$1,199", status: "delivered", date: "2024-01-15" },
    { id: "#ORD002", customer: "Jane Smith", product: "Samsung S23 Ultra", amount: "$1,099", status: "processing", date: "2024-01-14" },
    { id: "#ORD003", customer: "Mike Johnson", product: "Google Pixel 7 Pro", amount: "$899", status: "pending", date: "2024-01-14" },
    { id: "#ORD004", customer: "Sarah Williams", product: "OnePlus 11", amount: "$699", status: "delivered", date: "2024-01-13" },
    { id: "#ORD005", customer: "Tom Brown", product: "Xiaomi 13 Pro", amount: "$799", status: "cancelled", date: "2024-01-13" },
  ];

  const topProducts = [
    { name: "iPhone 14 Pro Max", sales: 245, revenue: "$293,755", stock: 23 },
    { name: "Samsung S23 Ultra", sales: 198, revenue: "$217,602", stock: 15 },
    { name: "Google Pixel 7 Pro", sales: 156, revenue: "$140,244", stock: 18 },
    { name: "OnePlus 11", sales: 134, revenue: "$93,666", stock: 12 },
    { name: "Xiaomi 13 Pro", sales: 98, revenue: "$78,302", stock: 9 },
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'delivered': return 'from-green-500 to-emerald-500';
      case 'processing': return 'from-blue-500 to-cyan-500';
      case 'pending': return 'from-yellow-500 to-amber-500';
      case 'cancelled': return 'from-red-500 to-rose-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'delivered': return CheckCircle;
      case 'processing': return Clock;
      case 'pending': return AlertCircle;
      case 'cancelled': return AlertCircle;
      default: return Clock;
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">
              <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
                Admin Dashboard
              </span>
            </h1>
            <p className="text-gray-400">
              Welcome back, Hafiz Sajid
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 glass-effect rounded-xl text-white font-medium flex items-center space-x-2 hover:bg-white/20 transition-all duration-300">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 p-0.5">
              <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center">
                <Smartphone className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const TrendIcon = stat.trend === 'up' ? TrendingUp : TrendingDown;
            
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 hover:scale-105 transition-all duration-500"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`} />
                
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.bgColor}`}>
                      <Icon className={`w-6 h-6 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`} />
                    </div>
                    <span className={`flex items-center text-sm ${
                      stat.trend === 'up' ? 'text-green-400' : 'text-red-400'
                    }`}>
                      <TrendIcon className="w-3 h-3 mr-1" />
                      {stat.change}
                    </span>
                  </div>
                  
                  <h3 className="text-gray-400 text-sm mb-1">
                    {stat.title}
                  </h3>
                  <p className="text-2xl font-bold text-white">
                    {stat.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search orders, products, customers..."
              className="w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 transition-colors"
            />
          </div>
          <button className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl text-white font-medium flex items-center justify-center space-x-2 hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300">
            <Filter className="w-5 h-5" />
            <span>Filter</span>
          </button>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Orders - Takes 2/3 width on large screens */}
          <div className="lg:col-span-2">
            <div className="glass-effect rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">
                  Recent Orders
                </h2>
                <button className="text-pink-400 hover:text-pink-300 text-sm font-medium transition-colors">
                  View All
                </button>
              </div>

              <div className="space-y-4">
                {recentOrders.map((order) => {
                  const StatusIcon = getStatusIcon(order.status);
                  return (
                    <div
                      key={order.id}
                      className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`p-2 rounded-lg bg-gradient-to-r ${getStatusColor(order.status)} bg-opacity-20`}>
                          <StatusIcon className={`w-4 h-4 ${
                            order.status === 'delivered' ? 'text-green-400' :
                            order.status === 'processing' ? 'text-blue-400' :
                            order.status === 'pending' ? 'text-yellow-400' :
                            'text-red-400'
                          }`} />
                        </div>
                        <div>
                          <p className="text-white font-medium">
                            {order.customer}
                          </p>
                          <p className="text-gray-400 text-sm">
                            {order.id} • {order.product}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-white font-bold">
                          {order.amount}
                        </p>
                        <p className={`text-xs ${
                          order.status === 'delivered' ? 'text-green-400' :
                          order.status === 'processing' ? 'text-blue-400' :
                          order.status === 'pending' ? 'text-yellow-400' :
                          'text-red-400'
                        }`}>
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Top Products - Takes 1/3 width on large screens */}
          <div className="lg:col-span-1">
            <div className="glass-effect rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">
                  Top Products
                </h2>
                <button className="text-pink-400 hover:text-pink-300 text-sm font-medium transition-colors">
                  View All
                </button>
              </div>

              <div className="space-y-4">
                {topProducts.map((product, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <p className="text-white font-medium text-sm">
                          {product.name}
                        </p>
                        <p className="text-gray-400 text-xs">
                          Stock: {product.stock}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-bold text-sm">
                        {product.revenue}
                      </p>
                      <p className="text-gray-400 text-xs">
                        {product.sales} sales
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <div className="glass-effect rounded-2xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: "Add Product", icon: Package, color: "from-pink-500 to-rose-500" },
                { label: "Manage Orders", icon: ShoppingCart, color: "from-purple-500 to-indigo-500" },
                { label: "View Customers", icon: Users, color: "from-cyan-500 to-blue-500" },
                { label: "Analytics", icon: TrendingUp, color: "from-green-500 to-emerald-500" },
              ].map((action, index) => {
                const Icon = action.icon;
                return (
                  <button
                    key={index}
                    className="group relative p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-r ${action.color} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300`} />
                    <div className="relative flex flex-col items-center space-y-2">
                      <div className={`p-2 rounded-lg bg-gradient-to-r ${action.color}`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-white text-sm font-medium">
                        {action.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}