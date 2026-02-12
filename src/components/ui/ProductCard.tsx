"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ShoppingCart, 
  Heart, 
  Star, 
  Eye, 
  Check, 
  Plus,
  ChevronLeft,
  ChevronRight,
  Shield,
  Truck,
  Clock
} from "lucide-react";

// Import Button component
import Button from "./Button";

interface ProductImage {
  src: string;
  alt: string;
}

interface ProductVariant {
  color: string;
  colorCode: string;
  price?: number;
  stock?: number;
  image?: string;
}

interface ProductReview {
  id: number;
  user: string;
  rating: number;
  comment: string;
  date: string;
  avatar?: string;
}

interface ProductCardProps {
  id: string | number;
  name: string;
  price: number;
  originalPrice?: number;
  images: string[] | ProductImage[];
  category?: string;
  brand?: string;
  rating?: number;
  reviewCount?: number;
  stock?: number;
  isNew?: boolean;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  discount?: number;
  colors?: string[] | ProductVariant[];
  storage?: string[];
  description?: string;
  shortDescription?: string;
  variants?: ProductVariant[];
  reviews?: ProductReview[];
  onAddToCart?: (id: string | number, quantity: number, variant?: any) => void;
  onAddToWishlist?: (id: string | number) => void;
  onQuickView?: (id: string | number) => void;
  href?: string;
  className?: string;
  layout?: "grid" | "list" | "compact";
  showRating?: boolean;
  showStock?: boolean;
  showActions?: boolean;
  showColors?: boolean;
  showStorage?: boolean;
  showDiscount?: boolean;
  showBadges?: boolean;
  animate?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({
  id,
  name,
  price,
  originalPrice,
  images,
  category,
  brand,
  rating = 0,
  reviewCount = 0,
  stock = 10,
  isNew = false,
  isFeatured = false,
  isBestSeller = false,
  discount,
  colors = [],
  storage = [],
  description,
  shortDescription,
  variants = [],
  reviews = [],
  onAddToCart,
  onAddToWishlist,
  onQuickView,
  href = "/products",
  className = "",
  layout = "grid",
  showRating = true,
  showStock = true,
  showActions = true,
  showColors = true,
  showStorage = true,
  showDiscount = true,
  showBadges = true,
  animate = true,
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [selectedColor, setSelectedColor] = useState<string>(
    typeof colors[0] === 'string' ? colors[0] : (colors[0] as ProductVariant)?.color || ''
  );
  const [selectedStorage, setSelectedStorage] = useState<string>(storage[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [isAddedToCart, setIsAddedToCart] = useState(false);

  const productImages = images.map(img => 
    typeof img === 'string' ? { src: img, alt: name } : img
  );

  const discountPercentage = discount || (originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0);

  const stockStatus = stock > 10 ? "In Stock" : stock > 0 ? "Low Stock" : "Out of Stock";
  const stockStatusColor = stock > 10 ? "text-green-400" : stock > 0 ? "text-yellow-400" : "text-red-400";
  const stockStatusBg = stock > 10 ? "from-green-500/20 to-emerald-500/20" : stock > 0 ? "from-yellow-500/20 to-amber-500/20" : "from-red-500/20 to-rose-500/20";

  const handleAddToCart = () => {
    setIsAddedToCart(true);
    onAddToCart?.(id, quantity, { color: selectedColor, storage: selectedStorage });
    setTimeout(() => setIsAddedToCart(false), 2000);
  };

  const handleAddToWishlist = () => {
    setIsInWishlist(!isInWishlist);
    onAddToWishlist?.(id);
  };

  const handleQuickView = () => {
    onQuickView?.(id);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % productImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length);
  };

  // Grid Layout
  if (layout === "grid") {
    return (
      <div
        className={`group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 ${
          animate ? "hover:scale-105 hover:shadow-pink-500/20" : ""
        } ${className}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Animated Gradient Border */}
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="relative m-[2px] bg-gray-900 rounded-2xl p-4">
          {/* Badges */}
          {showBadges && (
            <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
              {isNew && (
                <span className="px-3 py-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full text-xs text-white font-medium shadow-lg">
                  New
                </span>
              )}
              {isBestSeller && (
                <span className="px-3 py-1 bg-gradient-to-r from-yellow-500 to-amber-500 rounded-full text-xs text-white font-medium shadow-lg">
                  Best Seller
                </span>
              )}
              {isFeatured && (
                <span className="px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-xs text-white font-medium shadow-lg">
                  Featured
                </span>
              )}
              {discountPercentage > 0 && showDiscount && (
                <span className="px-3 py-1 bg-gradient-to-r from-red-500 to-rose-500 rounded-full text-xs text-white font-medium shadow-lg">
                  -{discountPercentage}%
                </span>
              )}
            </div>
          )}

          {/* Wishlist Button */}
          {showActions && (
            <button
              onClick={handleAddToWishlist}
              className="absolute top-4 right-4 z-10 p-2 glass-effect rounded-lg hover:bg-white/20 transition-colors"
            >
              <Heart
                className={`w-5 h-5 transition-colors ${
                  isInWishlist ? "fill-red-500 text-red-500" : "text-white"
                }`}
              />
            </button>
          )}

          {/* Image Section */}
          <div className="relative h-48 mb-4 rounded-xl overflow-hidden">
            {productImages.length > 0 && (
              <Image
                src={productImages[currentImageIndex].src}
                alt={productImages[currentImageIndex].alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transform group-hover:scale-110 transition-transform duration-700"
                priority={currentImageIndex === 0}
              />
            )}

            {/* Image Navigation */}
            {productImages.length > 1 && isHovered && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 glass-effect rounded-full hover:bg-white/20 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4 text-white" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 glass-effect rounded-full hover:bg-white/20 transition-colors"
                >
                  <ChevronRight className="w-4 h-4 text-white" />
                </button>
              </>
            )}

            {/* Image Indicators */}
            {productImages.length > 1 && (
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-1">
                {productImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                      index === currentImageIndex
                        ? "w-4 bg-gradient-to-r from-pink-500 to-purple-500"
                        : "bg-white/50 hover:bg-white"
                    }`}
                  />
                ))}
              </div>
            )}

            {/* Quick View Button */}
            {showActions && (
              <button
                onClick={handleQuickView}
                className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
              >
                <span className="px-4 py-2 glass-effect rounded-lg text-white text-sm font-medium flex items-center">
                  <Eye className="w-4 h-4 mr-2" />
                  Quick View
                </span>
              </button>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-2">
            {/* Category & Brand */}
            {(category || brand) && (
              <div className="flex items-center space-x-2 text-xs">
                {brand && <span className="text-pink-400">{brand}</span>}
                {category && (
                  <>
                    <span className="text-gray-600">•</span>
                    <span className="text-gray-400">{category}</span>
                  </>
                )}
              </div>
            )}

            {/* Product Name */}
            <Link href={`${href}/${id}`}>
              <h3 className="text-white font-semibold text-lg line-clamp-1 hover:text-pink-400 transition-colors">
                {name}
              </h3>
            </Link>

            {/* Short Description */}
            {shortDescription && (
              <p className="text-gray-400 text-sm line-clamp-2">
                {shortDescription}
              </p>
            )}

            {/* Rating */}
            {showRating && rating > 0 && (
              <div className="flex items-center space-x-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(rating)
                          ? "text-yellow-400 fill-yellow-400"
                          : i < rating
                          ? "text-yellow-400 fill-yellow-400 opacity-50"
                          : "text-gray-600"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-gray-400 text-xs">
                  ({reviewCount} reviews)
                </span>
              </div>
            )}

            {/* Color Options */}
            {showColors && colors.length > 0 && (
              <div className="flex items-center space-x-2">
                <span className="text-gray-400 text-xs">Colors:</span>
                <div className="flex space-x-1">
                  {colors.slice(0, 5).map((color, index) => {
                    const colorValue = typeof color === 'string' ? color : color.colorCode;
                    const colorName = typeof color === 'string' ? color : color.color;
                    return (
                      <button
                        key={index}
                        onClick={() => setSelectedColor(colorName)}
                        className={`w-5 h-5 rounded-full border-2 transition-all duration-300 ${
                          selectedColor === colorName
                            ? "border-pink-500 scale-110"
                            : "border-transparent hover:scale-110"
                        }`}
                        style={{ backgroundColor: colorValue }}
                        title={colorName}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            {/* Storage Options */}
            {showStorage && storage.length > 0 && (
              <div className="flex items-center space-x-2">
                <span className="text-gray-400 text-xs">Storage:</span>
                <div className="flex flex-wrap gap-1">
                  {storage.map((cap, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedStorage(cap)}
                      className={`px-2 py-0.5 text-xs rounded-md transition-all duration-300 ${
                        selectedStorage === cap
                          ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white"
                          : "bg-white/10 text-gray-400 hover:bg-white/20"
                      }`}
                    >
                      {cap}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Stock Status */}
            {showStock && (
              <div className={`inline-flex items-center px-2 py-1 rounded-full bg-gradient-to-r ${stockStatusBg}`}>
                {stock > 0 ? (
                  <Check className="w-3 h-3 mr-1 text-green-400" />
                ) : (
                  <Clock className="w-3 h-3 mr-1 text-red-400" />
                )}
                <span className={`text-xs ${stockStatusColor}`}>
                  {stockStatus}
                </span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-end justify-between">
              <div className="flex items-baseline space-x-2">
                <span className="text-2xl font-bold text-gradient">
                  ${price.toLocaleString()}
                </span>
                {originalPrice && showDiscount && (
                  <span className="text-sm text-gray-500 line-through">
                    ${originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
              
              {/* Quantity Selector */}
              <div className="flex items-center border border-white/20 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-1.5 hover:bg-white/10 rounded-l-lg transition-colors"
                  disabled={stock === 0}
                >
                  <Plus className="w-3.5 h-3.5 text-white rotate-45" />
                </button>
                <span className="px-2 py-1.5 text-white text-sm font-medium border-x border-white/20">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(Math.min(stock, quantity + 1))}
                  className="p-1.5 hover:bg-white/10 rounded-r-lg transition-colors"
                  disabled={stock === 0 || quantity >= stock}
                >
                  <Plus className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            {showActions && (
              <div className="flex items-center space-x-2 pt-2">
                <Button
                  variant={stock > 0 ? "gradient" : "glass"}
                  size="sm"
                  fullWidth
                  onClick={handleAddToCart}
                  disabled={stock === 0 || isAddedToCart}
                  icon={
                    isAddedToCart ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <ShoppingCart className="w-4 h-4" />
                    )
                  }
                >
                  {isAddedToCart ? "Added!" : stock > 0 ? "Add to Cart" : "Out of Stock"}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // List Layout
  if (layout === "list") {
    return (
      <div
        className={`group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 ${
          animate ? "hover:shadow-pink-500/20" : ""
        } ${className}`}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
        
        <div className="relative flex flex-col md:flex-row gap-6 p-6">
          {/* Image Section */}
          <div className="relative w-full md:w-48 h-48 rounded-xl overflow-hidden flex-shrink-0">
            <Image
              src={productImages[0].src}
              alt={productImages[0].alt}
              fill
              sizes="(max-width: 768px) 100vw, 192px"
              className="object-cover"
            />
            
            {/* Badges */}
            {showBadges && isNew && (
              <span className="absolute top-2 left-2 px-2 py-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full text-xs text-white">
                New
              </span>
            )}
          </div>

          {/* Product Info */}
          <div className="flex-1 space-y-3">
            <div>
              <h3 className="text-white font-semibold text-xl mb-1">
                {name}
              </h3>
              {description && (
                <p className="text-gray-400 text-sm line-clamp-2">
                  {description}
                </p>
              )}
            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center text-sm text-gray-400">
                <Shield className="w-4 h-4 mr-1 text-green-400" />
                1 Year Warranty
              </div>
              <div className="flex items-center text-sm text-gray-400">
                <Truck className="w-4 h-4 mr-1 text-blue-400" />
                Free Shipping
              </div>
            </div>

            {/* Rating */}
            {showRating && rating > 0 && (
              <div className="flex items-center space-x-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-600"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-gray-400 text-sm">
                  ({reviewCount} reviews)
                </span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-baseline space-x-3">
              <span className="text-3xl font-bold text-gradient">
                ${price.toLocaleString()}
              </span>
              {originalPrice && (
                <span className="text-lg text-gray-500 line-through">
                  ${originalPrice.toLocaleString()}
                </span>
              )}
            </div>
          </div>

          {/* Actions */}
          {showActions && (
            <div className="flex md:flex-col justify-end gap-2">
              <Button
                variant="gradient"
                size="md"
                onClick={handleAddToCart}
                icon={<ShoppingCart className="w-4 h-4" />}
              >
                Add to Cart
              </Button>
              <Button
                variant="outline"
                size="md"
                onClick={handleAddToWishlist}
                icon={
                  <Heart
                    className={`w-4 h-4 ${
                      isInWishlist ? "fill-red-500 text-red-500" : ""
                    }`}
                  />
                }
              >
                Wishlist
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Compact Layout
  return (
    <div
      className={`group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl overflow-hidden hover:scale-105 transition-all duration-300 ${className}`}
    >
      <div className="relative flex items-center space-x-3 p-3">
        {/* Image */}
        <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
          <Image
            src={productImages[0].src}
            alt={productImages[0].alt}
            fill
            sizes="64px"
            className="object-cover"
          />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-medium text-sm truncate">
            {name}
          </h3>
          <p className="text-gradient font-bold text-sm">
            ${price.toLocaleString()}
          </p>
          {showStock && (
            <p className={`text-xs ${stockStatusColor}`}>
              {stockStatus}
            </p>
          )}
        </div>

        {/* Actions */}
        {showActions && (
          <div className="flex items-center space-x-1">
            <button
              onClick={handleAddToWishlist}
              className="p-1.5 glass-effect rounded-lg hover:bg-white/20 transition-colors"
            >
              <Heart
                className={`w-4 h-4 ${
                  isInWishlist ? "fill-red-500 text-red-500" : "text-white"
                }`}
              />
            </button>
            <button
              onClick={handleAddToCart}
              className="p-1.5 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300"
            >
              <ShoppingCart className="w-4 h-4 text-white" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// Product Card Grid Component
interface ProductGridProps {
  products: ProductCardProps[];
  columns?: 2 | 3 | 4 | 5;
  gap?: "sm" | "md" | "lg";
  className?: string;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  columns = 4,
  gap = "md",
  className = "",
}) => {
  const gridCols = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
    5: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5",
  };

  const gapSizes = {
    sm: "gap-3",
    md: "gap-4",
    lg: "gap-6",
  };

  return (
    <div className={`grid ${gridCols[columns]} ${gapSizes[gap]} ${className}`}>
      {products.map((product) => (
        <ProductCard key={product.id} {...product} />
      ))}
    </div>
  );
};

// Product Card Skeleton Component
export const ProductCardSkeleton: React.FC<{ layout?: "grid" | "list" | "compact" }> = ({
  layout = "grid",
}) => {
  if (layout === "grid") {
    return (
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-4 animate-pulse">
        <div className="h-48 bg-white/10 rounded-xl mb-4" />
        <div className="space-y-3">
          <div className="h-4 bg-white/10 rounded w-3/4" />
          <div className="h-3 bg-white/10 rounded w-1/2" />
          <div className="h-8 bg-white/10 rounded w-1/3" />
          <div className="h-10 bg-white/10 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-4 animate-pulse">
      <div className="flex gap-4">
        <div className="w-24 h-24 bg-white/10 rounded-xl" />
        <div className="flex-1 space-y-3">
          <div className="h-4 bg-white/10 rounded w-3/4" />
          <div className="h-3 bg-white/10 rounded w-1/2" />
          <div className="h-6 bg-white/10 rounded w-1/3" />
        </div>
      </div>
    </div>
  );
};

export default ProductCard;