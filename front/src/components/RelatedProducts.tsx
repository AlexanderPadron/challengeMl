import { useNavigate } from 'react-router-dom';
import { useProduct } from '@/hooks/products';
import { useEffect, useState } from 'react';

interface RelatedProduct {
  id: string;
  title: string;
  price: number;
  currency: string;
  images: string[];
  shipping: {
    free: boolean;
  };
}

interface RelatedProductsProps {
  currentProductId?: string;
}

const RelatedProducts = ({ currentProductId }: RelatedProductsProps) => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<RelatedProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://192.168.25.3:8000/api/products');
        if (response.ok) {
          const data = await response.json();
          // Filtrar el producto actual
          const filtered = data.filter((p: RelatedProduct) => p.id !== currentProductId);
          setProducts(filtered);
        }
      } catch (error) {
        console.error('Error fetching related products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [currentProductId]);

  const formatPrice = (price: number, currency: string) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (loading) {
    return (
      <section className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-foreground">Productos relacionados</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-card rounded-lg p-4 animate-pulse h-64"></div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="mt-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-foreground">Productos relacionados</h2>
        <span className="text-xs text-muted-foreground">Ad</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((product) => (
          <div
            key={product.id}
            onClick={() => navigate(`/${product.id}`)}
            className="bg-card rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer border border-border"
          >
            <div className="aspect-square mb-3 overflow-hidden rounded">
              <img
                src={product.images[0]}
                alt={product.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform"
              />
            </div>
            <p className="text-lg font-medium text-foreground mb-1">
              {formatPrice(product.price, product.currency)}
            </p>
            {product.shipping.free && (
              <p className="text-xs text-shipping mb-2">Envío gratis</p>
            )}
            <h3 className="text-sm text-foreground line-clamp-2">{product.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RelatedProducts;
