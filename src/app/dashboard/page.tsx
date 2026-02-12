"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  User,
  Package,
  ShoppingCart,
  Heart,
  Settings,
  LogOut,
  MapPin,
  CreditCard,
  Bell,
  Star,
  Clock,
  ChevronRight,
  Edit,
  Home,
  Phone,
  Mail,
  Shield,
  TrendingUp,
  DollarSign,
  Users,
  Smartphone,
  CheckCircle,
  XCircle,
  AlertCircle,
  Download,
  Calendar
} from "lucide-react";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [isEditing, setIsEditing] = useState(false);

  const userData = {
    name: "Hafiz Sajid Syed",
    email: "hafiz.sajid@example.com",
    phone: "+92 300 1234567",
    address: "123 Mobile Street, Tech City, TC 12345",
    memberSince: "January 2023",
    avatar: "/n1.jpeg",
    role: "Premium Member"
  };

  const stats = [
    {
      title: "Total Orders",
      value: "24",
      change: "+12%",
      trend: "up",
      icon: ShoppingCart,
      color: "from-pink-500 to-rose-500",
      bgColor: "from-pink-500/20 to-rose-500/20"
    },
    {
      title: "Wishlist",
      value: "8",
      change: "+2",
      trend: "up",
      icon: Heart,
      color: "from-purple-500 to-indigo-500",
      bgColor: "from-purple-500/20 to-indigo-500/20"
    },
    {
      title: "Reviews",
      value: "15",
      change: "+5",
      trend: "up",
      icon: Star,
      color: "from-cyan-500 to-blue-500",
      bgColor: "from-cyan-500/20 to-blue-500/20"
    },
    {
      title: "Saved Items",
      value: "12",
      change: "-3",
      trend: "down",
      icon: Package,
      color: "from-green-500 to-emerald-500",
      bgColor: "from-green-500/20 to-emerald-500/20"
    }
  ];

  const recentOrders = [
    { 
      id: "#ORD001", 
      date: "2024-01-15", 
      product: "iPhone 14 Pro Max", 
      amount: "$1,199", 
      status: "delivered",
      image: "/n1.jpeg"
    },
    { 
      id: "#ORD002", 
      date: "2024-01-14", 
      product: "Samsung S23 Ultra", 
      amount: "$1,099", 
      status: "processing",
      image: "/n2.jpeg"
    },
    { 
      id: "#ORD003", 
      date: "2024-01-12", 
      product: "Google Pixel 7 Pro", 
      amount: "$899", 
      status: "shipped",
      image: "/n3.jpeg"
    },
    { 
      id: "#ORD004", 
      date: "2024-01-10", 
      product: "OnePlus 11", 
      amount: "$699", 
      status: "delivered",
      image: "/n4.jpeg"
    }
  ];

  const wishlistItems = [
    { id: 1, name: "iPhone 14 Pro Max", price: "$1,199", stock: "In Stock", image: "/n1.jpeg" },
    { id: 2, name: "Samsung S23 Ultra", price: "$1,099", stock: "In Stock", image: "/n2.jpeg" },
    { id: 3, name: "Google Pixel 7 Pro", price: "$899", stock: "Low Stock", image: "/n3.jpeg" }
  ];

  const recentActivities = [
    { action: "Order placed", item: "iPhone 14 Pro Max", time: "2 hours ago", icon: ShoppingCart },
    { action: "Review added", item: "Samsung S23 Ultra", time: "1 day ago", icon: Star },
    { action: "Item saved", item: "Google Pixel 7 Pro", time: "2 days ago", icon: Heart },
    { action: "Order delivered", item: "OnePlus 11", time: "3 days ago", icon: CheckCircle }
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'delivered': return 'from-green-500 to-emerald-500';
      case 'shipped': return 'from-blue-500 to-cyan-500';
      case 'processing': return 'from-yellow-500 to-amber-500';
      case 'cancelled': return 'from-red-500 to-rose-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'delivered': return CheckCircle;
      case 'shipped': return Package;
      case 'processing': return Clock;
      case 'cancelled': return XCircle;
      default: return AlertCircle;
    }
  };

  const getStatusTextColor = (status: string) => {
    switch(status) {
      case 'delivered': return 'text-green-400';
      case 'shipped': return 'text-blue-400';
      case 'processing': return 'text-yellow-400';
      case 'cancelled': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: Home },
    { id: "orders", label: "Orders", icon: ShoppingCart },
    { id: "wishlist", label: "Wishlist", icon: Heart },
    { id: "reviews", label: "Reviews", icon: Star },
    { id: "profile", label: "Profile", icon: User },
    { id: "settings", label: "Settings", icon: Settings }
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dashboard Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
          <div className="flex items-center space-x-4">
            {/* Profile Image */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full blur-xl opacity-60" />
              <div className="relative w-20 h-20 rounded-full border-4 border-white/20 overflow-hidden">
                <Image
                  src={userData.avatar}
                  alt={userData.name}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <h1 className="text-3xl font-bold text-white">
                  {userData.name}
                </h1>
                <span className="px-3 py-1 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full text-xs text-white font-medium">
                  {userData.role}
                </span>
              </div>
              <p className="text-gray-400">
                Member since {userData.memberSince}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative p-2 glass-effect rounded-lg hover:bg-white/10 transition-colors">
              <Bell className="w-5 h-5 text-white" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-pink-500 rounded-full" />
            </button>
            <button className="px-4 py-2 glass-effect rounded-lg text-white font-medium flex items-center space-x-2 hover:bg-white/10 transition-colors">
              <Download className="w-4 h-4" />
              <span>Export Data</span>
            </button>
            <button className="p-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg text-white hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Dashboard Tabs - Mobile Responsive */}
        <div className="mb-8 overflow-x-auto pb-2">
          <div className="flex space-x-2 min-w-max">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 flex items-center space-x-2 ${
                    activeTab === tab.id
                      ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white"
                      : "glass-effect text-gray-400 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Overview Tab Content */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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

            {/* Recent Orders & Activities */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Recent Orders - Takes 2/3 width */}
              <div className="lg:col-span-2">
                <div className="glass-effect rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-white">
                      Recent Orders
                    </h2>
                    <Link 
                      href="/dashboard?tab=orders"
                      onClick={() => setActiveTab("orders")}
                      className="text-pink-400 hover:text-pink-300 text-sm font-medium flex items-center transition-colors"
                    >
                      View All
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Link>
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
                            <div className="relative w-12 h-12 rounded-lg overflow-hidden">
                              <Image
                                src={order.image}
                                alt={order.product}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <p className="text-white font-medium">
                                {order.product}
                              </p>
                              <p className="text-gray-400 text-sm">
                                {order.id} • {order.date}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-white font-bold">
                              {order.amount}
                            </p>
                            <div className="flex items-center justify-end space-x-1">
                              <StatusIcon className={`w-3 h-3 ${getStatusTextColor(order.status)}`} />
                              <p className={`text-xs ${getStatusTextColor(order.status)}`}>
                                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Recent Activities - Takes 1/3 width */}
              <div className="lg:col-span-1">
                <div className="glass-effect rounded-2xl p-6">
                  <h2 className="text-xl font-bold text-white mb-6">
                    Recent Activity
                  </h2>

                  <div className="space-y-4">
                    {recentActivities.map((activity, index) => {
                      const Icon = activity.icon;
                      return (
                        <div key={index} className="flex items-start space-x-3">
                          <div className="p-2 bg-white/5 rounded-lg">
                            <Icon className="w-4 h-4 text-pink-400" />
                          </div>
                          <div className="flex-1">
                            <p className="text-white text-sm font-medium">
                              {activity.action}
                            </p>
                            <p className="text-gray-400 text-xs">
                              {activity.item} • {activity.time}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Wishlist Preview */}
            <div className="glass-effect rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">
                  Your Wishlist
                </h2>
                <Link 
                  href="/dashboard?tab=wishlist"
                  onClick={() => setActiveTab("wishlist")}
                  className="text-pink-400 hover:text-pink-300 text-sm font-medium flex items-center transition-colors"
                >
                  View All
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {wishlistItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                  >
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-medium text-sm">
                        {item.name}
                      </p>
                      <p className="text-gradient font-bold">
                        {item.price}
                      </p>
                      <p className={`text-xs ${
                        item.stock === 'In Stock' ? 'text-green-400' : 'text-yellow-400'
                      }`}>
                        {item.stock}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Orders Tab Content */}
        {activeTab === "orders" && (
          <div className="glass-effect rounded-2xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">
              All Orders
            </h2>
            <div className="space-y-4">
              {recentOrders.map((order) => {
                const StatusIcon = getStatusIcon(order.status);
                return (
                  <div
                    key={order.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                  >
                    <div className="flex items-center space-x-4 mb-3 sm:mb-0">
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden">
                        <Image
                          src={order.image}
                          alt={order.product}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-white font-medium">
                          {order.product}
                        </p>
                        <p className="text-gray-400 text-sm">
                          Order {order.id}
                        </p>
                        <p className="text-gray-400 text-xs">
                          {order.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end sm:space-x-6">
                      <p className="text-white font-bold">
                        {order.amount}
                      </p>
                      <div className="flex items-center space-x-2">
                        <div className={`px-3 py-1 rounded-full bg-gradient-to-r ${getStatusColor(order.status)} bg-opacity-20 flex items-center space-x-1`}>
                          <StatusIcon className={`w-3 h-3 ${getStatusTextColor(order.status)}`} />
                          <span className={`text-xs ${getStatusTextColor(order.status)}`}>
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </span>
                        </div>
                        <button className="p-2 text-pink-400 hover:text-pink-300 hover:bg-pink-400/10 rounded-lg transition-colors">
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Wishlist Tab Content */}
        {activeTab === "wishlist" && (
          <div className="glass-effect rounded-2xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">
              My Wishlist
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {wishlistItems.map((item) => (
                <div
                  key={item.id}
                  className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-4 hover:scale-105 transition-all duration-500"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-500" />
                  <div className="relative">
                    <div className="relative h-32 w-full rounded-lg overflow-hidden mb-3">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <h3 className="text-white font-medium mb-1">
                      {item.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <p className="text-gradient font-bold">
                        {item.price}
                      </p>
                      <p className={`text-xs ${
                        item.stock === 'In Stock' ? 'text-green-400' : 'text-yellow-400'
                      }`}>
                        {item.stock}
                      </p>
                    </div>
                    <button className="w-full mt-3 px-3 py-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg text-white text-sm font-medium hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300">
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Profile Tab Content */}
        {activeTab === "profile" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Information */}
            <div className="lg:col-span-2">
              <div className="glass-effect rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-white">
                    Profile Information
                  </h2>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="p-2 text-pink-400 hover:text-pink-300 hover:bg-pink-400/10 rounded-lg transition-colors"
                  >
                    <Edit className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-400 text-sm mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={userData.name}
                        disabled={!isEditing}
                        className="w-full px-4 py-2 bg-white/10 backdrop-blur-lg border border-white/20 rounded-lg text-white disabled:opacity-60 focus:outline-none focus:border-pink-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={userData.email}
                        disabled={!isEditing}
                        className="w-full px-4 py-2 bg-white/10 backdrop-blur-lg border border-white/20 rounded-lg text-white disabled:opacity-60 focus:outline-none focus:border-pink-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={userData.phone}
                      disabled={!isEditing}
                      className="w-full px-4 py-2 bg-white/10 backdrop-blur-lg border border-white/20 rounded-lg text-white disabled:opacity-60 focus:outline-none focus:border-pink-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-1">
                      Address
                    </label>
                    <textarea
                      value={userData.address}
                      disabled={!isEditing}
                      rows={3}
                      className="w-full px-4 py-2 bg-white/10 backdrop-blur-lg border border-white/20 rounded-lg text-white disabled:opacity-60 focus:outline-none focus:border-pink-500 transition-colors resize-none"
                    />
                  </div>

                  {isEditing && (
                    <div className="flex justify-end space-x-3 pt-4">
                      <button
                        onClick={() => setIsEditing(false)}
                        className="px-6 py-2 glass-effect rounded-lg text-white font-medium hover:bg-white/10 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => setIsEditing(false)}
                        className="px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg text-white font-medium hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300"
                      >
                        Save Changes
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Account Summary */}
            <div className="lg:col-span-1">
              <div className="glass-effect rounded-2xl p-6">
                <h2 className="text-xl font-bold text-white mb-6">
                  Account Summary
                </h2>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-400 text-sm">Member Since</span>
                    </div>
                    <span className="text-white text-sm font-medium">
                      {userData.memberSince}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <ShoppingCart className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-400 text-sm">Total Orders</span>
                    </div>
                    <span className="text-white text-sm font-medium">
                      24
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-400 text-sm">Reviews</span>
                    </div>
                    <span className="text-white text-sm font-medium">
                      15
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Heart className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-400 text-sm">Wishlist</span>
                    </div>
                    <span className="text-white text-sm font-medium">
                      8
                    </span>
                  </div>

                  <div className="pt-4 mt-4 border-t border-white/20">
                    <div className="flex items-center space-x-2">
                      <Shield className="w-4 h-4 text-green-400" />
                      <span className="text-green-400 text-xs">
                        Account Verified
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Settings Tab Content */}
        {activeTab === "settings" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Notification Settings */}
            <div className="glass-effect rounded-2xl p-6">
              <h2 className="text-xl font-bold text-white mb-6">
                Notification Preferences
              </h2>

              <div className="space-y-4">
                {[
                  { label: "Order Updates", description: "Get notifications about your orders", enabled: true },
                  { label: "Promotions & Offers", description: "Receive special offers and discounts", enabled: false },
                  { label: "Product Recommendations", description: "Personalized product suggestions", enabled: true },
                  { label: "Newsletter", description: "Weekly tech news and updates", enabled: false }
                ].map((setting, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium text-sm">
                        {setting.label}
                      </p>
                      <p className="text-gray-400 text-xs">
                        {setting.description}
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        defaultChecked={setting.enabled}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-white/20 rounded-full peer peer-checked:bg-gradient-to-r peer-checked:from-pink-500 peer-checked:to-purple-500 transition-all duration-300" />
                      <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 peer-checked:translate-x-5" />
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Methods */}
            <div className="glass-effect rounded-2xl p-6">
              <h2 className="text-xl font-bold text-white mb-6">
                Payment Methods
              </h2>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <CreditCard className="w-5 h-5 text-pink-400" />
                    <div>
                      <p className="text-white font-medium text-sm">
                        Visa •••• 4242
                      </p>
                      <p className="text-gray-400 text-xs">
                        Expires 12/25
                      </p>
                    </div>
                  </div>
                  <span className="px-2 py-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full text-xs text-white">
                    Default
                  </span>
                </div>

                <button className="w-full px-4 py-3 glass-effect rounded-lg text-white font-medium flex items-center justify-center space-x-2 hover:bg-white/10 transition-colors">
                  <CreditCard className="w-4 h-4" />
                  <span>Add Payment Method</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Add this missing component for TrendingDown
const TrendingDown = (props: any) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
    <polyline points="16 17 22 17 22 11" />
  </svg>
);