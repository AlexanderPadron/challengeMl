import { useState, useEffect } from 'react';
import { Product, ProductResponse } from './types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://192.168.25.3:8000';

// Mock data como fallback
const mockProduct: Product = {
  id: 'MLA123456789',
  title: 'Samsung Galaxy A55 5G Dual SIM 256 GB azul oscuro 8 GB RAM',
  price: 439000,
  originalPrice: 599990,
  discount: 27,
  currency: 'ARS',
  condition: 'new',
  soldQuantity: 500,
  stock: 50,
  availableQuantity: 50,
  rating: 4.7,
  reviewCount: 210,
  images: [
    'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop',
  ],
  color: 'Azul oscuro',
  colorOptions: ['#1a1a2e', '#d1d5db', '#581c87'],
  seller: {
    id: 'SELL123',
    name: 'Samsung',
    isOfficial: true,
    logo: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=100&h=100&fit=crop',
    sales: '+500mil',
    followers: '+5mil',
    products: '+1000',
    reputation: 'platinum',
    rating: 4.9,
  },
  shipping: {
    free: true,
    estimatedDelivery: 'Llega gratis mañana',
    full: true,
  },
  description: 'El Samsung Galaxy A55 5G combina un diseño elegante con tecnología de vanguardia.',
  features: [
    'Memoria RAM: 8 GB.',
    'Dispositivo desbloqueado para que elijas la compañía telefónica que prefieras.',
    'Compatible con redes 5G.',
  ],
  category: 'Celulares y Smartphones',
  categoryRank: 15,
  isBestseller: true,
};

// Transformador de datos del API al formato del frontend
const transformApiProduct = (apiProduct: any): Product => {
  return {
    id: apiProduct.id,
    title: apiProduct.title,
    price: apiProduct.price,
    originalPrice: apiProduct.original_price,
    discount: apiProduct.discount,
    currency: apiProduct.currency,
    condition: apiProduct.condition,
    soldQuantity: apiProduct.sold_quantity,
    stock: apiProduct.stock,
    availableQuantity: apiProduct.available_quantity,
    rating: apiProduct.rating,
    reviewCount: apiProduct.review_count,
    images: apiProduct.images,
    color: apiProduct.color,
    colorOptions: apiProduct.color_options,
    seller: {
      id: apiProduct.seller.id,
      name: apiProduct.seller.name,
      isOfficial: apiProduct.seller.is_official,
      logo: apiProduct.seller.logo,
      sales: apiProduct.seller.sales,
      followers: apiProduct.seller.followers,
      products: apiProduct.seller.products,
      reputation: apiProduct.seller.reputation,
      rating: apiProduct.seller.rating,
    },
    shipping: {
      free: apiProduct.shipping.free,
      estimatedDelivery: apiProduct.shipping.estimated_delivery,
      full: apiProduct.shipping.full,
    },
    description: apiProduct.description,
    features: apiProduct.features,
    category: apiProduct.category,
    categoryRank: apiProduct.category_rank,
    isBestseller: apiProduct.is_bestseller,
    characteristics: apiProduct.characteristics,
  };
};

export const useProduct = (id?: string): ProductResponse => {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        // Intentar obtener del API real
        const response = await fetch(`${API_BASE_URL}/api/products/${id}`);

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error('Producto no encontrado');
          }
          throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const apiProduct = await response.json();
        const transformedProduct = transformApiProduct(apiProduct);
        setProduct(transformedProduct);
      } catch (err) {
        console.warn('Error fetching from API, using mock data:', err);
        // Fallback a mock data para desarrollo
        if (id === 'MLA123456789') {
          await new Promise(resolve => setTimeout(resolve, 500)); // Simular delay
          setProduct(mockProduct);
        } else {
          setError(err instanceof Error ? err : new Error('Error desconocido'));
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  return {
    product,
    loading,
    error,
  };
};
