export interface Characteristic {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  currency: string;
  condition: 'new' | 'used';
  soldQuantity: number;
  stock: number;
  availableQuantity: number;
  rating: number;
  reviewCount: number;
  images: string[];
  color: string;
  colorOptions?: string[];
  seller: Seller;
  shipping: Shipping;
  description: string;
  features: string[];
  category: string;
  categoryRank?: number;
  isBestseller?: boolean;
  characteristics?: Characteristic[];
}

export interface Seller {
  id: string;
  name: string;
  isOfficial: boolean;
  logo?: string;
  sales: string;
  followers: string;
  products: string;
  reputation: 'platinum' | 'gold' | 'silver';
  rating: number;
}

export interface Shipping {
  free: boolean;
  estimatedDelivery: string;
  full: boolean;
}

export interface ProductResponse {
  product: Product;
  loading: boolean;
  error: Error | null;
}
