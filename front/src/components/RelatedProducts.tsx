const relatedProducts = [
  {
    id: 1,
    title: "Samsung Galaxy A54 5G 128GB",
    price: "$ 349.990",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300&h=300&fit=crop",
    shipping: "Envío gratis",
  },
  {
    id: 2,
    title: "Samsung Galaxy S23 Ultra 256GB",
    price: "$ 899.990",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=300&fit=crop",
    shipping: "Envío gratis",
  },
  {
    id: 3,
    title: "iPhone 15 Pro 128GB",
    price: "$ 999.990",
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=300&h=300&fit=crop",
    shipping: "Envío gratis",
  },
  {
    id: 4,
    title: "Motorola Edge 40 Neo 256GB",
    price: "$ 299.990",
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=300&h=300&fit=crop",
    shipping: "Envío gratis",
  },
];

const RelatedProducts = () => {
  return (
    <section className="mt-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-foreground">
          Productos relacionados
        </h2>
        <span className="text-xs text-muted-foreground">Ad</span>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {relatedProducts.map((product) => (
          <div
            key={product.id}
            className="bg-card rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer border border-border"
          >
            <div className="aspect-square mb-3 overflow-hidden rounded">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform"
              />
            </div>
            <p className="text-lg font-medium text-foreground mb-1">
              {product.price}
            </p>
            <p className="text-xs text-shipping mb-2">{product.shipping}</p>
            <h3 className="text-sm text-foreground line-clamp-2">
              {product.title}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RelatedProducts;
