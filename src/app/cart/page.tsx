"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  Shield, 
  Truck, 
  CreditCard,
  Tag,
  Heart,
  X
} from "lucide-react";

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "iPhone 14 Pro Max",
      price: 1199,
      quantity: 1,
      image: "/n1.jpeg",
      color: "Deep Purple",
      storage: "256GB",
      inStock: true
    },
    {
      id: 2,
      name: "Samsung S23 Ultra",
      price: 1099,
      quantity: 1,
      image: "/n2.jpeg",
      color: "Phantom Black",
      storage: "512GB",
      inStock: true
    },
    {
      id: 3,
      name: "Google Pixel 7 Pro",
      price: 899,
      quantity: 2,
      image: "/n3.jpeg",
      color: "Obsidian",
      storage: "128GB",
      inStock: true
    }
  ]);

  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems(items =>
      items.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 500 ? 0 : 49;
  const tax = subtotal * 0.08;
  const discount = promoApplied ? subtotal * 0.1 : 0;
  const total = subtotal + shipping + tax - discount;

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-4 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full mb-4">
            <ShoppingCart className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
              Your Cart
            </span>
          </h1>
          <p className="text-gray-400 text-lg">
            {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        {cartItems.length === 0 ? (
          /* Empty Cart */
          <div className="glass-effect rounded-3xl p-12 text-center max-w-2xl mx-auto">
            <div className="inline-flex p-6 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full mb-6">
              <ShoppingCart className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">
              Your cart is empty
            </h2>
            <p className="text-gray-400 mb-8">
              Looks like you haven't added any items to your cart yet.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300"
            >
              Start Shopping
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        ) : (
          /* Cart with Items */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items - Takes 2/3 width */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-4 hover:scale-102 transition-all duration-500"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500" />
                  
                  <div className="relative flex flex-col sm:flex-row gap-4">
                    {/* Product Image */}
                    <div className="relative w-full sm:w-32 h-32 rounded-xl overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-20" />
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-2">
                        <div>
                          <h3 className="text-white font-semibold text-lg mb-1">
                            {item.name}
                          </h3>
                          <div className="flex flex-wrap gap-2 mb-2">
                            <span className="px-2 py-1 bg-white/10 rounded-lg text-xs text-gray-300">
                              {item.color}
                            </span>
                            <span className="px-2 py-1 bg-white/10 rounded-lg text-xs text-gray-300">
                              {item.storage}
                            </span>
                            {item.inStock && (
                              <span className="px-2 py-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg text-xs text-white">
                                In Stock
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-gradient">
                            ${item.price}
                          </p>
                          <p className="text-sm text-gray-400">
                            each
                          </p>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center border border-white/20 rounded-lg">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-2 hover:bg-white/10 rounded-l-lg transition-colors"
                            >
                              <Minus className="w-4 h-4 text-white" />
                            </button>
                            <span className="px-4 py-2 text-white font-medium border-x border-white/20">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-2 hover:bg-white/10 rounded-r-lg transition-colors"
                            >
                              <Plus className="w-4 h-4 text-white" />
                            </button>
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-2 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                        <div className="flex items-center space-x-3">
                          <button className="p-2 text-pink-400 hover:text-pink-300 hover:bg-pink-400/10 rounded-lg transition-colors">
                            <Heart className="w-5 h-5" />
                          </button>
                          <p className="text-white font-bold">
                            ${item.price * item.quantity}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Continue Shopping */}
              <div className="flex justify-between items-center pt-4">
                <Link
                  href="/products"
                  className="text-pink-400 hover:text-pink-300 transition-colors flex items-center"
                >
                  <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                  Continue Shopping
                </Link>
                <button
                  onClick={() => setCartItems([])}
                  className="text-red-400 hover:text-red-300 transition-colors text-sm"
                >
                  Clear Cart
                </button>
              </div>
            </div>

            {/* Order Summary - Takes 1/3 width */}
            <div className="lg:col-span-1">
              <div className="glass-effect rounded-2xl p-6 sticky top-24">
                <h2 className="text-xl font-bold text-white mb-6">
                  Order Summary
                </h2>

                {/* Price Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Shipping</span>
                    {shipping === 0 ? (
                      <span className="text-green-400">Free</span>
                    ) : (
                      <span>${shipping.toFixed(2)}</span>
                    )}
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Tax (8%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between text-green-400">
                      <span>Discount (10%)</span>
                      <span>-${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="border-t border-white/20 pt-3">
                    <div className="flex justify-between text-white font-bold text-lg">
                      <span>Total</span>
                      <span className="text-gradient">${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Promo Code */}
                <div className="mb-6">
                  <label className="block text-white text-sm font-medium mb-2">
                    Promo Code
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="text"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        placeholder="Enter code"
                        className="w-full pl-9 pr-3 py-2 bg-white/10 backdrop-blur-lg border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 transition-colors"
                      />
                    </div>
                    <button
                      onClick={() => {
                        if (promoCode.toUpperCase() === "SAVE10") {
                          setPromoApplied(true);
                        }
                      }}
                      className="px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg text-white font-medium text-sm hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300"
                    >
                      Apply
                    </button>
                  </div>
                  {promoApplied && (
                    <p className="text-green-400 text-xs mt-2">
                      ✓ Promo code applied successfully!
                    </p>
                  )}
                </div>

                {/* Checkout Button */}
                <button className="w-full py-4 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl text-white font-semibold mb-4 hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300 flex items-center justify-center">
                  Proceed to Checkout
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>

                {/* Payment Methods */}
                <div className="text-center">
                  <p className="text-gray-400 text-sm mb-3">
                    We accept
                  </p>
                  <div className="flex justify-center space-x-3">
                    <div className="p-2 bg-white/10 rounded-lg">
                      <CreditCard className="w-5 h-5 text-white" />
                    </div>
                    <div className="p-2 bg-white/10 rounded-lg">
                      <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
                      </svg>
                    </div>
                    <div className="p-2 bg-white/10 rounded-lg">
                      <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/>
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Free Shipping Banner */}
                {subtotal < 500 && (
                  <div className="mt-6 p-4 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-xl border border-blue-500/30">
                    <div className="flex items-start space-x-3">
                      <Truck className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-white text-sm font-medium">
                          Add ${(500 - subtotal).toFixed(2)} more for free shipping
                        </p>
                        <p className="text-gray-400 text-xs mt-1">
                          Free shipping on orders over $500
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Guarantee */}
                <div className="mt-6 flex items-center justify-center space-x-2">
                  <Shield className="w-4 h-4 text-green-400" />
                  <span className="text-gray-400 text-xs">
                    Secure checkout guaranteed
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}