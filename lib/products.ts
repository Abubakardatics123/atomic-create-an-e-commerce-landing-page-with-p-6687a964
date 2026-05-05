import { Product } from "./types";

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Noise-Cancelling Headphones",
    price: 79.99,
    originalPrice: 129.99,
    image: "https://m.media-amazon.com/images/I/614XfrOiMRL._AC_UF894,1000_QL80_.jpg",
    category: "Electronics",
    rating: 4.8,
    reviewCount: 2341,
    badge: "sale",
    description: "Premium sound with 30-hour battery life and active noise cancellation.",
  },
  {
    id: 2,
    name: "Minimalist Leather Watch",
    price: 149.00,
    image: "https://m.media-amazon.com/images/I/614XfrOiMRL._AC_UF894,1000_QL80_.jpg",
    category: "Accessories",
    rating: 4.6,
    reviewCount: 876,
    badge: "new",
    description: "Slim profile with genuine leather strap and sapphire crystal glass.",
  },
  {
    id: 3,
    name: "Ultralight Running Sneakers",
    price: 89.95,
    originalPrice: 119.95,
    image: "https://feature.com/cdn/shop/files/PUMA-HP-Banner-Mobile-4.30.26-405341-03.jpg?v=1777611929&width=750",
    category: "Footwear",
    rating: 4.7,
    reviewCount: 1543,
    badge: "sale",
    description: "Breathable mesh upper with responsive foam cushioning for all-day comfort.",
  },
  {
    id: 4,
    name: "Portable Bluetooth Speaker",
    price: 59.99,
    image: "https://feature.com/cdn/shop/files/PUMA-HP-Banner-Mobile-4.30.26-405341-03.jpg?v=1777611929&width=750",
    category: "Electronics",
    rating: 4.5,
    reviewCount: 987,
    badge: "hot",
    description: "360° surround sound, waterproof IPX7 rating, 12-hour playtime.",
  },
  {
    id: 5,
    name: "Organic Cotton Crew Tee",
    price: 34.00,
    image: "https://www.fairindigo.com/cdn/shop/files/BG_OF_04891_White_FW23_13011.jpg?v=1772568336&width=1920",
    category: "Clothing",
    rating: 4.4,
    reviewCount: 654,
    description: "100% GOTS-certified organic cotton, pre-shrunk, available in 12 colors.",
  },
  {
    id: 6,
    name: "Stainless Steel Water Bottle",
    price: 28.50,
    originalPrice: 39.99,
    image: "https://m.media-amazon.com/images/I/517NxAIGK9L.jpg",
    category: "Accessories",
    rating: 4.9,
    reviewCount: 3210,
    badge: "sale",
    description: "Double-wall vacuum insulation keeps drinks cold 24h or hot 12h.",
  },
  {
    id: 7,
    name: "Smart Fitness Tracker Band",
    price: 49.99,
    image: "https://m.media-amazon.com/images/I/71yuLu8Ou9L.jpg",
    category: "Electronics",
    rating: 4.3,
    reviewCount: 1120,
    badge: "new",
    description: "Heart rate, sleep tracking, SpO2 monitor, and 7-day battery life.",
  },
  {
    id: 8,
    name: "Canvas Backpack 30L",
    price: 64.00,
    image: "https://asroutdoor.com/cdn/shop/files/Untitled-20.jpg?v=1760299672&width=1946",
    category: "Accessories",
    rating: 4.6,
    reviewCount: 789,
    description: "Waxed canvas with padded laptop sleeve and ergonomic shoulder straps.",
  },
  {
    id: 9,
    name: "Slim Fit Chino Pants",
    price: 55.00,
    originalPrice: 75.00,
    image: "https://m.media-amazon.com/images/I/61ELTn+o-SL._AC_UY1000_.jpg",
    category: "Clothing",
    rating: 4.5,
    reviewCount: 432,
    badge: "sale",
    description: "Stretch twill fabric with a modern slim fit, wrinkle-resistant finish.",
  },
  {
    id: 10,
    name: "Mechanical Keyboard TKL",
    price: 109.00,
    image: "https://i.rtings.com/assets/pages/ATQ9oxjh/best-tkl-keyboards-20250404-medium.jpg?format=auto",
    category: "Electronics",
    rating: 4.8,
    reviewCount: 2087,
    badge: "hot",
    description: "Tenkeyless layout with tactile brown switches and RGB backlighting.",
  },
  {
    id: 11,
    name: "Leather Chelsea Boots",
    price: 139.00,
    originalPrice: 179.00,
    image: "http://lennertson.com/cdn/shop/files/CLOSE_RIDER_GASTON_01.jpg?v=1759421429",
    category: "Footwear",
    rating: 4.7,
    reviewCount: 561,
    badge: "sale",
    description: "Full-grain leather upper with elastic side panels and stacked heel.",
  },
  {
    id: 12,
    name: "Merino Wool Sweater",
    price: 89.00,
    image: "https://www.sweatershop.com/media/catalog/product/cache/2a3a8a0f8ca5c43cbada7421bb722618/7/2/721a9967.jpg",
    category: "Clothing",
    rating: 4.6,
    reviewCount: 345,
    badge: "new",
    description: "Extra-fine 17.5 micron merino wool, naturally temperature-regulating.",
  },
];

export const categories = ["All", "Electronics", "Clothing", "Footwear", "Accessories"];
