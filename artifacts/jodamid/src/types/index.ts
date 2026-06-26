export type Category = "Dresses" | "Skirts" | "Tops";

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  image: string;
  images: string[];
  rating: number;
  reviews: number;
  sizes: string[];
  colors: { name: string; hex: string }[];
  stock: number;
  description: string;
  isNew?: boolean;
  bestSeller?: boolean;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
}

export interface Review {
  id: string;
  productId?: string;
  customer: string;
  rating: number;
  quote: string;
  date?: string;
}

export interface Order {
  id: string;
  date: string;
  itemsCount: number;
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  items: CartItem[];
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  isDefault?: boolean;
}
