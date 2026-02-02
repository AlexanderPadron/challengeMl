import { useState, useEffect } from 'react';
import { Product, ProductResponse } from './types';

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
    'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1512054502232-10a0a035d672?w=600&h=600&fit=crop',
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
  description: `El Samsung Galaxy A55 5G combina un diseño elegante con tecnología de vanguardia. 
Su pantalla Super AMOLED de 6.6 pulgadas ofrece colores vibrantes y negros profundos, 
perfecta para disfrutar de contenido multimedia o trabajar en movimiento.

Con 256 GB de almacenamiento interno y 8 GB de RAM, tendrás espacio de sobra para 
todas tus aplicaciones, fotos y videos. El procesador Exynos 1480 garantiza un 
rendimiento fluido incluso en las tareas más exigentes.

Su sistema de triple cámara de 50 MP captura imágenes nítidas y detalladas en 
cualquier condición de iluminación. La batería de 5000 mAh con carga rápida de 
25W te mantiene conectado durante todo el día.

Compatible con redes 5G para velocidades de conexión ultrarrápidas. Resistente 
al agua y al polvo con certificación IP67. Incluye lector de huellas bajo la 
pantalla para máxima seguridad.`,
  features: [
    'Memoria RAM: 8 GB.',
    'Dispositivo desbloqueado para que elijas la compañía telefónica que prefieras.',
    'Compatible con redes 5G.',
    'Pantalla de 6.6".',
    'Memoria interna de 256GB.',
  ],
  category: 'Celulares y Smartphones',
  categoryRank: 15,
  isBestseller: true,
};

export const useProduct = (id?: string): ProductResponse => {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Simulate error for testing (uncomment to test error state)
        // if (Math.random() > 0.9) {
        //   throw new Error('Failed to fetch product');
        // }
        
        setProduct(mockProduct);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Unknown error'));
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
