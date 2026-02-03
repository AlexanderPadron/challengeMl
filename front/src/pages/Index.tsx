import { useParams } from 'react-router-dom';
import Header from '@/components/Header';
import {
  ProductGallery,
  ProductInfo,
  BuyBox,
  ProductDescription,
  ProductSkeleton,
  ErrorState,
} from '@/components/product';
import RelatedProducts from '@/components/RelatedProducts';
import ProductCharacteristics from '@/components/ProductCharacteristics';
import { useProduct } from '@/hooks/products';

const Index = () => {
  const { productId } = useParams<{ productId: string }>();
  // Si no hay productId en la URL, usar uno por defecto
  const id = productId || 'MLA123456789';
  const { product, loading, error } = useProduct(id);

  if (loading) {
    return <ProductSkeleton />;
  }

  // Si hay error o no hay producto, mostrar mensaje de error + productos relacionados
  if (error || !product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="container mx-auto px-4 py-4">
          {/* Mensaje de error */}
          <div className="bg-card rounded-lg border border-border p-8 mb-8 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-50 flex items-center justify-center">
              <svg
                className="w-8 h-8 text-red-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            
            <h2 className="text-xl font-semibold text-foreground mb-2">
              ¡Ups! Algo salió mal
            </h2>
            
            <p className="text-muted-foreground mb-4">
              No pudimos cargar el producto que buscas.
            </p>
            
            <p className="text-sm text-muted-foreground">
              Pero no te preocupes, aquí tienes otros productos que podrían interesarte:
            </p>
          </div>

          {/* Productos relacionados */}
          <RelatedProducts currentProductId={id} />
        </main>

        {/* Footer */}
        <footer className="mt-12 py-8 bg-card border-t border-border">
          <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
            <p>© 2026 Demo Store. Este es un diseño de demostración inspirado en MercadoLibre.</p>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-4">
        {/* Breadcrumb */}
        <nav className="text-sm text-muted-foreground mb-4 flex items-center justify-between">
          <div className="flex items-center gap-1 flex-wrap">
            <span className="hover:text-primary-action cursor-pointer">Volver al listado</span>
            <span className="mx-1">|</span>
            <span className="hover:text-primary-action cursor-pointer">Celulares y Telefonía</span>
            <span className="mx-1">›</span>
            <span className="hover:text-primary-action cursor-pointer">Celulares y Smartphones</span>
            <span className="mx-1">›</span>
            <span className="hover:text-primary-action cursor-pointer">Samsung</span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-sm">
            <a href="#" className="hover:text-primary-action">
              Vender uno igual
            </a>
            <span>|</span>
            <a href="#" className="hover:text-primary-action">
              Compartir
            </a>
          </div>
        </nav>

        {/* Main Product Layout - 3 columns on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left Column - Image Gallery */}
          <div className="lg:col-span-5 bg-card rounded-lg p-4">
            <ProductGallery product={product} />
          </div>

          {/* Middle Column - Product Info */}
          <div className="lg:col-span-4 bg-card rounded-lg p-6">
            <ProductInfo product={product} />
          </div>

          {/* Right Column - Buy Box */}
          <div className="lg:col-span-3">
            <BuyBox product={product} />
          </div>
        </div>

        {/* Description */}
        <div className="mt-6 bg-card rounded-lg">
          <div className="p-6 md:p-8">
            <ProductDescription product={product} />
            <ProductCharacteristics product={product} />
          </div>
        </div>

        {/* Related Products */}
        <RelatedProducts currentProductId={id} />
      </main>

      {/* Footer */}
      <footer className="mt-12 py-8 bg-card border-t border-border">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2026 Demo Store. Este es un diseño de demostración inspirado en MercadoLibre.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
