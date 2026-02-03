import { Product } from '@/hooks/products';

interface ProductCharacteristicsProps {
  product: Product;
}

const ProductCharacteristics = ({ product }: ProductCharacteristicsProps) => {
  // Si el producto tiene characteristics del API, usarlas
  // Si no, mostrar mensaje o usar datos por defecto
  const characteristics = product.characteristics || [];

  if (characteristics.length === 0) {
    return (
      <section className="py-8 border-t border-border">
        <h2 className="text-2xl font-semibold text-foreground mb-6">
          Características del producto
        </h2>
        <p className="text-muted-foreground">No hay características disponibles para este producto.</p>
      </section>
    );
  }

  return (
    <section className="py-8 border-t border-border">
      <h2 className="text-2xl font-semibold text-foreground mb-6">
        Características del producto
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
        {characteristics.map((item, index) => (
          <div
            key={index}
            className={`flex py-3 ${
              index % 2 === 0 ? "bg-muted/30" : ""
            } px-4 rounded-sm`}
          >
            <span className="text-sm text-muted-foreground w-40 flex-shrink-0">
              {item.label}
            </span>
            <span className="text-sm text-foreground font-medium">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductCharacteristics;
