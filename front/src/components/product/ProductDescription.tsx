import { Product } from '@/hooks/products';

interface ProductDescriptionProps {
  product: Product;
}

export const ProductDescription = ({ product }: ProductDescriptionProps) => {
  const paragraphs = product.description.split('\n\n');

  return (
    <section className="py-8">
      <h2 className="text-2xl font-semibold text-foreground mb-6">Descripción</h2>
      <div className="text-foreground/80 space-y-4 leading-relaxed">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
};
