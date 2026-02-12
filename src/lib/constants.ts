// Site Configuration
export const SITE_CONFIG = {
  name: "Hafiz Sajid Mobile Shop",
  shortName: "Hafiz Sajid",
  description: "Your premier destination for premium mobile phones and accessories",
  url: "https://hafizsajid.com",
  logo: "/logo.png",
  favicon: "/favicon.ico",
  themeColor: "#ec4899",
  backgroundColor: "#0f172a",
  email: "info@hafizsajid.com",
  phone: "+92 300 1234567",
  address: "123 Mobile Street, Tech City, TC 12345",
  established: 2018,
  since: "2018",
  founder: "Hafiz Sajid Syed",
  ceo: "Hafiz Sajid Syed",
} as const;

// Navigation Links
export const NAV_LINKS = [
  { href: "/", label: "Home", icon: "Home", authRequired: false },
  { href: "/products", label: "Products", icon: "Package", authRequired: false },
  { href: "/about", label: "About", icon: "Info", authRequired: false },
  { href: "/contact", label: "Contact", icon: "Phone", authRequired: false },
  { href: "/cart", label: "Cart", icon: "ShoppingCart", authRequired: false },
  { href: "/dashboard", label: "Dashboard", icon: "LayoutDashboard", authRequired: true },
  { href: "/admin", label: "Admin", icon: "Shield", authRequired: true, role: "admin" },
] as const;

// Footer Links
export const FOOTER_LINKS = {
  quickLinks: [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
    { href: "/faq", label: "FAQ" },
    { href: "/shipping", label: "Shipping Policy" },
    { href: "/returns", label: "Returns Policy" },
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms & Conditions" },
  ],
  categories: [
    { href: "/products?category=smartphones", label: "Smartphones" },
    { href: "/products?category=tablets", label: "Tablets" },
    { href: "/products?category=watches", label: "Smart Watches" },
    { href: "/products?category=headphones", label: "Audio" },
    { href: "/products?category=gaming", label: "Gaming" },
    { href: "/products?category=accessories", label: "Accessories" },
  ],
  support: [
    { href: "/contact", label: "Contact Us" },
    { href: "/help", label: "Help Center" },
    { href: "/track-order", label: "Track Order" },
    { href: "/warranty", label: "Warranty" },
    { href: "/repair", label: "Repair Service" },
  ],
} as const;

// Social Media Links
export const SOCIAL_LINKS = [
  { name: "Facebook", href: "https://facebook.com/hafizsajid", icon: "Facebook", color: "from-blue-600 to-blue-700" },
  { name: "Twitter", href: "https://twitter.com/hafizsajid", icon: "Twitter", color: "from-sky-400 to-sky-500" },
  { name: "Instagram", href: "https://instagram.com/hafizsajid", icon: "Instagram", color: "from-pink-500 to-purple-500" },
  { name: "YouTube", href: "https://youtube.com/hafizsajid", icon: "Youtube", color: "from-red-600 to-red-700" },
  { name: "LinkedIn", href: "https://linkedin.com/company/hafizsajid", icon: "Linkedin", color: "from-blue-700 to-blue-800" },
  { name: "TikTok", href: "https://tiktok.com/@hafizsajid", icon: "TikTok", color: "from-gray-900 to-gray-800" },
  { name: "WhatsApp", href: "https://wa.me/923001234567", icon: "MessageCircle", color: "from-green-500 to-emerald-600" },
] as const;

// Products Data
export const PRODUCTS = [
  {
    id: 1,
    name: "iPhone 14 Pro Max",
    slug: "iphone-14-pro-max",
    brand: "Apple",
    category: "Smartphones",
    price: 1199,
    originalPrice: 1299,
    discount: 8,
    rating: 4.8,
    reviewCount: 1245,
    stock: 45,
    isNew: false,
    isFeatured: true,
    isBestSeller: true,
    images: ["/n1.jpeg", "/n1-1.jpeg", "/n1-2.jpeg"],
    colors: [
      { color: "Deep Purple", colorCode: "#5E4B5C", stock: 15 },
      { color: "Gold", colorCode: "#FFD700", stock: 12 },
      { color: "Silver", colorCode: "#C0C0C0", stock: 10 },
      { color: "Space Black", colorCode: "#1C1C1C", stock: 8 },
    ],
    storage: ["128GB", "256GB", "512GB", "1TB"],
    specifications: {
      display: "6.7-inch Super Retina XDR",
      processor: "A16 Bionic",
      ram: "6GB",
      camera: "48MP + 12MP + 12MP",
      battery: "4323 mAh",
      os: "iOS 16",
    },
    description: "The iPhone 14 Pro Max features a stunning 6.7-inch Super Retina XDR display with ProMotion, the powerful A16 Bionic chip, and a pro camera system that takes low-light photos to a whole new level.",
    shortDescription: "Apple's most advanced iPhone with Dynamic Island and Always-On display.",
  },
  {
    id: 2,
    name: "Samsung S23 Ultra",
    slug: "samsung-s23-ultra",
    brand: "Samsung",
    category: "Smartphones",
    price: 1099,
    originalPrice: 1199,
    discount: 8,
    rating: 4.7,
    reviewCount: 987,
    stock: 32,
    isNew: false,
    isFeatured: true,
    isBestSeller: true,
    images: ["/n2.jpeg", "/n2-1.jpeg", "/n2-2.jpeg"],
    colors: [
      { color: "Phantom Black", colorCode: "#1A1A1A", stock: 12 },
      { color: "Cream", colorCode: "#FFFDD0", stock: 10 },
      { color: "Green", colorCode: "#228B22", stock: 6 },
      { color: "Lavender", colorCode: "#E6E6FA", stock: 4 },
    ],
    storage: ["256GB", "512GB", "1TB"],
    specifications: {
      display: "6.8-inch Dynamic AMOLED 2X",
      processor: "Snapdragon 8 Gen 2",
      ram: "8GB/12GB",
      camera: "200MP + 12MP + 10MP + 10MP",
      battery: "5000 mAh",
      os: "Android 13",
    },
    description: "The Samsung Galaxy S23 Ultra is the ultimate smartphone for those who demand the best. Featuring a built-in S Pen, 200MP camera, and epic battery life.",
    shortDescription: "Premium Android with built-in S Pen and 200MP camera.",
  },
  {
    id: 3,
    name: "Google Pixel 7 Pro",
    slug: "google-pixel-7-pro",
    brand: "Google",
    category: "Smartphones",
    price: 899,
    originalPrice: 999,
    discount: 10,
    rating: 4.6,
    reviewCount: 756,
    stock: 28,
    isNew: true,
    isFeatured: true,
    isBestSeller: false,
    images: ["/n3.jpeg", "/n3-1.jpeg", "/n3-2.jpeg"],
    colors: [
      { color: "Obsidian", colorCode: "#1E1E1E", stock: 12 },
      { color: "Snow", colorCode: "#FFFAFA", stock: 10 },
      { color: "Hazel", colorCode: "#8E7618", stock: 6 },
    ],
    storage: ["128GB", "256GB", "512GB"],
    specifications: {
      display: "6.7-inch LTPO OLED",
      processor: "Google Tensor G2",
      ram: "12GB",
      camera: "50MP + 48MP + 12MP",
      battery: "5000 mAh",
      os: "Android 13",
    },
    description: "Google Pixel 7 Pro is the most advanced Pixel yet. With the Google Tensor G2 chip, it's faster, more efficient, and more personalized.",
    shortDescription: "Pure Android experience with exceptional camera.",
  },
  {
    id: 4,
    name: "OnePlus 11",
    slug: "oneplus-11",
    brand: "OnePlus",
    category: "Smartphones",
    price: 699,
    originalPrice: 799,
    discount: 12,
    rating: 4.5,
    reviewCount: 543,
    stock: 56,
    isNew: true,
    isFeatured: false,
    isBestSeller: false,
    images: ["/n4.jpeg", "/n4-1.jpeg", "/n4-2.jpeg"],
    colors: [
      { color: "Titan Black", colorCode: "#2C2C2C", stock: 25 },
      { color: "Eternal Green", colorCode: "#1F3A3F", stock: 18 },
      { color: "Jupiter Rock", colorCode: "#8B7D6B", stock: 13 },
    ],
    storage: ["128GB", "256GB", "512GB"],
    specifications: {
      display: "6.7-inch Fluid AMOLED",
      processor: "Snapdragon 8 Gen 2",
      ram: "8GB/16GB",
      camera: "50MP + 48MP + 32MP",
      battery: "5000 mAh",
      os: "Android 13",
    },
    description: "OnePlus 11 features the latest Snapdragon 8 Gen 2 processor, Hasselblad camera system, and 100W fast charging.",
    shortDescription: "Flagship killer with Hasselblad camera.",
  },
  {
    id: 5,
    name: "Xiaomi 13 Pro",
    slug: "xiaomi-13-pro",
    brand: "Xiaomi",
    category: "Smartphones",
    price: 799,
    originalPrice: 899,
    discount: 11,
    rating: 4.6,
    reviewCount: 432,
    stock: 23,
    isNew: true,
    isFeatured: true,
    isBestSeller: false,
    images: ["/n5.jpeg", "/n5-1.jpeg", "/n5-2.jpeg"],
    colors: [
      { color: "Ceramic Black", colorCode: "#2B2B2B", stock: 10 },
      { color: "Ceramic White", colorCode: "#F5F5F5", stock: 8 },
      { color: "Ceramic Green", colorCode: "#2E5C4E", stock: 5 },
    ],
    storage: ["256GB", "512GB"],
    specifications: {
      display: "6.73-inch LTPO AMOLED",
      processor: "Snapdragon 8 Gen 2",
      ram: "12GB",
      camera: "50.3MP + 50MP + 50MP",
      battery: "4820 mAh",
      os: "Android 13",
    },
    description: "Xiaomi 13 Pro features a 1-inch Leica professional camera sensor, Snapdragon 8 Gen 2, and 120W HyperCharge.",
    shortDescription: "Leica co-engineered camera system.",
  },
] as const;

// Categories
export const CATEGORIES = [
  { id: 1, name: "Smartphones", slug: "smartphones", icon: "Smartphone", count: 124, color: "from-pink-500 to-rose-500" },
  { id: 2, name: "Tablets", slug: "tablets", icon: "Tablet", count: 45, color: "from-purple-500 to-indigo-500" },
  { id: 3, name: "Smart Watches", slug: "smart-watches", icon: "Watch", count: 67, color: "from-cyan-500 to-blue-500" },
  { id: 4, name: "Audio", slug: "audio", icon: "Headphones", count: 89, color: "from-green-500 to-emerald-500" },
  { id: 5, name: "Gaming", slug: "gaming", icon: "Gamepad", count: 34, color: "from-orange-500 to-red-500" },
  { id: 6, name: "Cameras", slug: "cameras", icon: "Camera", count: 28, color: "from-yellow-500 to-amber-500" },
  { id: 7, name: "Accessories", slug: "accessories", icon: "Smartphone", count: 156, color: "from-indigo-500 to-purple-500" },
  { id: 8, name: "Chargers", slug: "chargers", icon: "Battery", count: 78, color: "from-lime-500 to-green-500" },
  { id: 9, name: "Cases", slug: "cases", icon: "Shield", count: 92, color: "from-pink-500 to-purple-500" },
  { id: 10, name: "Screen Protectors", slug: "screen-protectors", icon: "Smartphone", count: 67, color: "from-blue-500 to-cyan-500" },
] as const;

// Brands
export const BRANDS = [
  { id: 1, name: "Apple", slug: "apple", logo: "/brands/apple.png", count: 45 },
  { id: 2, name: "Samsung", slug: "samsung", logo: "/brands/samsung.png", count: 52 },
  { id: 3, name: "Google", slug: "google", logo: "/brands/google.png", count: 18 },
  { id: 4, name: "OnePlus", slug: "oneplus", logo: "/brands/oneplus.png", count: 15 },
  { id: 5, name: "Xiaomi", slug: "xiaomi", logo: "/brands/xiaomi.png", count: 28 },
  { id: 6, name: "Sony", slug: "sony", logo: "/brands/sony.png", count: 12 },
  { id: 7, name: "Nokia", slug: "nokia", logo: "/brands/nokia.png", count: 8 },
  { id: 8, name: "Motorola", slug: "motorola", logo: "/brands/motorola.png", count: 14 },
  { id: 9, name: "Huawei", slug: "huawei", logo: "/brands/huawei.png", count: 16 },
  { id: 10, name: "Oppo", slug: "oppo", logo: "/brands/oppo.png", count: 19 },
] as const;

// Orders
export const ORDERS = [
  { id: "#ORD001", customer: "John Doe", email: "john@example.com", product: "iPhone 14 Pro Max", amount: 1199, status: "delivered", date: "2024-01-15", payment: "paid", shipping: "delivered" },
  { id: "#ORD002", customer: "Jane Smith", email: "jane@example.com", product: "Samsung S23 Ultra", amount: 1099, status: "processing", date: "2024-01-14", payment: "paid", shipping: "processing" },
  { id: "#ORD003", customer: "Mike Johnson", email: "mike@example.com", product: "Google Pixel 7 Pro", amount: 899, status: "shipped", date: "2024-01-14", payment: "paid", shipping: "shipped" },
  { id: "#ORD004", customer: "Sarah Williams", email: "sarah@example.com", product: "OnePlus 11", amount: 699, status: "delivered", date: "2024-01-13", payment: "paid", shipping: "delivered" },
  { id: "#ORD005", customer: "Tom Brown", email: "tom@example.com", product: "Xiaomi 13 Pro", amount: 799, status: "pending", date: "2024-01-13", payment: "pending", shipping: "pending" },
  { id: "#ORD006", customer: "Emily Davis", email: "emily@example.com", product: "iPhone 14 Pro", amount: 999, status: "cancelled", date: "2024-01-12", payment: "refunded", shipping: "cancelled" },
  { id: "#ORD007", customer: "David Wilson", email: "david@example.com", product: "Samsung S23", amount: 799, status: "delivered", date: "2024-01-12", payment: "paid", shipping: "delivered" },
  { id: "#ORD008", customer: "Lisa Anderson", email: "lisa@example.com", product: "Google Pixel 7", amount: 599, status: "processing", date: "2024-01-11", payment: "paid", shipping: "processing" },
] as const;

// Order Statuses
export const ORDER_STATUSES = {
  pending: { label: "Pending", color: "from-yellow-500 to-amber-500", icon: "Clock" },
  processing: { label: "Processing", color: "from-blue-500 to-cyan-500", icon: "Package" },
  shipped: { label: "Shipped", color: "from-indigo-500 to-purple-500", icon: "Truck" },
  delivered: { label: "Delivered", color: "from-green-500 to-emerald-500", icon: "CheckCircle" },
  cancelled: { label: "Cancelled", color: "from-red-500 to-rose-500", icon: "XCircle" },
  refunded: { label: "Refunded", color: "from-orange-500 to-red-500", icon: "RotateCcw" },
} as const;

// Payment Methods
export const PAYMENT_METHODS = [
  { id: 1, name: "Credit Card", icon: "CreditCard", color: "from-blue-500 to-cyan-500" },
  { id: 2, name: "Debit Card", icon: "CreditCard", color: "from-green-500 to-emerald-500" },
  { id: 3, name: "PayPal", icon: "Wallet", color: "from-blue-600 to-indigo-600" },
  { id: 4, name: "Google Pay", icon: "Smartphone", color: "from-gray-900 to-gray-800" },
  { id: 5, name: "Apple Pay", icon: "Smartphone", color: "from-gray-900 to-black" },
  { id: 6, name: "Cash on Delivery", icon: "DollarSign", color: "from-pink-500 to-purple-500" },
] as const;

// Shipping Methods
export const SHIPPING_METHODS = [
  { id: 1, name: "Standard Shipping", price: 0, days: "5-7", icon: "Truck" },
  { id: 2, name: "Express Shipping", price: 15, days: "2-3", icon: "Package" },
  { id: 3, name: "Next Day Delivery", price: 25, days: "1", icon: "Clock" },
] as const;

// FAQ Data
export const FAQ_ITEMS = [
  {
    question: "What is your return policy?",
    answer: "We offer a 7-day hassle-free return policy on all products in their original condition with original packaging. Simply contact our support team to initiate the return process.",
    category: "returns",
  },
  {
    question: "Do you offer warranty on products?",
    answer: "Yes, all our products come with manufacturer warranty ranging from 6 months to 1 year depending on the brand and model. We also offer extended warranty plans for select products.",
    category: "warranty",
  },
  {
    question: "How long does shipping take?",
    answer: "Free shipping takes 3-5 business days. Express shipping (additional $15) takes 2-3 business days. Next day delivery (additional $25) is available for orders placed before 2 PM.",
    category: "shipping",
  },
  {
    question: "Are your products authentic?",
    answer: "100% authentic products with original accessories and packaging. We are authorized retailers for all major brands including Apple, Samsung, Google, and OnePlus.",
    category: "products",
  },
  {
    question: "Do you offer international shipping?",
    answer: "Currently, we only ship within the country. However, we are working on expanding our shipping capabilities to select international locations soon.",
    category: "shipping",
  },
  {
    question: "How can I track my order?",
    answer: "Once your order is shipped, you will receive a tracking number via email and SMS. You can also track your order from your dashboard or our 'Track Order' page.",
    category: "orders",
  },
] as const;

// Testimonials
export const TESTIMONIALS = [
  {
    id: 1,
    name: "Ahmed Khan",
    role: "Verified Buyer",
    avatar: "/avatars/user1.jpg",
    rating: 5,
    comment: "Excellent service! The iPhone I purchased was genuine and delivered before the estimated date. Will definitely shop again.",
    product: "iPhone 14 Pro Max",
    date: "2024-01-10",
  },
  {
    id: 2,
    name: "Fatima Ali",
    role: "Verified Buyer",
    avatar: "/avatars/user2.jpg",
    rating: 5,
    comment: "Best prices in town and authentic products. The customer support team was very helpful in answering all my questions.",
    product: "Samsung S23 Ultra",
    date: "2024-01-08",
  },
  {
    id: 3,
    name: "Usman Chaudhry",
    role: "Verified Buyer",
    avatar: "/avatars/user3.jpg",
    rating: 4.5,
    comment: "Great experience shopping here. The product quality is excellent and the packaging was secure. Highly recommended!",
    product: "Google Pixel 7 Pro",
    date: "2024-01-05",
  },
] as const;

// Promo Codes
export const PROMO_CODES = [
  { code: "SAVE10", discount: 10, type: "percentage", minOrder: 100, expiry: "2024-12-31" },
  { code: "WELCOME20", discount: 20, type: "percentage", minOrder: 200, expiry: "2024-12-31" },
  { code: "FLAT50", discount: 50, type: "fixed", minOrder: 500, expiry: "2024-12-31" },
  { code: "FREESHIP", discount: 0, type: "shipping", minOrder: 50, expiry: "2024-12-31" },
] as const;

// Currency
export const CURRENCY = {
  code: "USD",
  symbol: "$",
  name: "US Dollar",
} as const;

// Tax Rate
export const TAX_RATE = 0.08; // 8%

// Free Shipping Threshold
export const FREE_SHIPPING_THRESHOLD = 500;

// Pagination
export const ITEMS_PER_PAGE = 12;

// Date Formats
export const DATE_FORMATS = {
  display: "MMM dd, yyyy",
  api: "yyyy-MM-dd",
  time: "hh:mm a",
  full: "MMMM dd, yyyy hh:mm a",
} as const;

// Theme Colors
export const THEME_COLORS = {
  primary: "#ec4899",
  secondary: "#8b5cf6",
  accent: "#06b6d4",
  success: "#10b981",
  warning: "#f59e0b",
  danger: "#ef4444",
  dark: "#0f172a",
  light: "#f8fafc",
} as const;

// Breakpoints
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

// Animation Durations
export const ANIMATION = {
  fast: 150,
  normal: 300,
  slow: 500,
  slower: 800,
} as const;

// Routes
export const ROUTES = {
  home: "/",
  products: "/products",
  product: (slug: string) => `/products/${slug}`,
  category: (slug: string) => `/products?category=${slug}`,
  brand: (slug: string) => `/products?brand=${slug}`,
  about: "/about",
  contact: "/contact",
  cart: "/cart",
  checkout: "/checkout",
  dashboard: "/dashboard",
  admin: "/admin",
  login: "/login",
  register: "/register",
  forgotPassword: "/forgot-password",
  profile: "/dashboard/profile",
  orders: "/dashboard/orders",
  wishlist: "/dashboard/wishlist",
  settings: "/dashboard/settings",
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  required: "This field is required",
  email: "Please enter a valid email address",
  password: "Password must be at least 8 characters",
  passwordMatch: "Passwords do not match",
  phone: "Please enter a valid phone number",
  url: "Please enter a valid URL",
  number: "Please enter a valid number",
  min: (min: number) => `Value must be at least ${min}`,
  max: (max: number) => `Value must be at most ${max}`,
  minLength: (min: number) => `Must be at least ${min} characters`,
  maxLength: (max: number) => `Must be at most ${max} characters`,
  serverError: "Something went wrong. Please try again later.",
  notFound: "Page not found",
  unauthorized: "You are not authorized to view this page",
  forbidden: "You do not have permission to access this resource",
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  addedToCart: "Product added to cart successfully",
  removedFromCart: "Product removed from cart successfully",
  addedToWishlist: "Product added to wishlist successfully",
  removedFromWishlist: "Product removed from wishlist successfully",
  orderPlaced: "Order placed successfully",
  profileUpdated: "Profile updated successfully",
  passwordChanged: "Password changed successfully",
  reviewSubmitted: "Review submitted successfully",
  contactSubmitted: "Message sent successfully",
  newsletterSubscribed: "Successfully subscribed to newsletter",
} as const;

// SEO Defaults
export const SEO_DEFAULTS = {
  title: "Hafiz Sajid Mobile Shop - Premium Mobile Phones",
  description: "Shop the latest smartphones at unbeatable prices. Genuine products, warranty included, and free shipping on orders over $500.",
  keywords: "mobile phones, smartphones, iPhone, Samsung, Google Pixel, OnePlus, Xiaomi, buy mobile online",
  author: "Hafiz Sajid Syed",
  ogImage: "/og-image.jpg",
  twitterHandle: "@hafizsajid",
} as const;

export default {
  SITE_CONFIG,
  NAV_LINKS,
  FOOTER_LINKS,
  SOCIAL_LINKS,
  PRODUCTS,
  CATEGORIES,
  BRANDS,
  ORDERS,
  ORDER_STATUSES,
  PAYMENT_METHODS,
  SHIPPING_METHODS,
  FAQ_ITEMS,
  TESTIMONIALS,
  PROMO_CODES,
  CURRENCY,
  TAX_RATE,
  FREE_SHIPPING_THRESHOLD,
  ITEMS_PER_PAGE,
  DATE_FORMATS,
  THEME_COLORS,
  BREAKPOINTS,
  ANIMATION,
  ROUTES,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  SEO_DEFAULTS,
};