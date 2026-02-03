import { useState } from 'react';
import { Product } from '@/hooks/products';

interface ProductGalleryProps {
  product: Product;
}

export const ProductGallery = ({ product }: ProductGalleryProps) => {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <div className="flex flex-col gap-4">
      {/* Desktop: Thumbnails on left + Main image */}
      <div className="hidden md:flex gap-4">
        {/* Thumbnails - Vertical on left */}
        <div className="flex flex-col gap-2 flex-shrink-0">
          {product.images.map((img, index) => (
            <button
              key={index}
              onMouseEnter={() => setSelectedImage(index)}
              onClick={() => setSelectedImage(index)}
              className={`w-[70px] h-[70px] rounded border overflow-hidden transition-all ${
                selectedImage === index
                  ? 'border-primary-action border-2'
                  : 'border-border hover:border-primary-action'
              }`}
            >
              <img
                src={img}
                alt={`Vista ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>

        {/* Main image */}
        <div className="flex-1 flex items-center justify-center">
          <div className="relative w-full max-w-[400px] aspect-square">
            <img
              src={product.images[selectedImage]}
              alt={product.title}
              className="w-full h-full object-contain cursor-zoom-in"
            />
          </div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="flex md:hidden flex-col gap-4">
        {/* Main image */}
        <div className="flex items-center justify-center">
          <div className="relative w-full max-w-[400px] aspect-square">
            <img
              src={product.images[selectedImage]}
              alt={product.title}
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Mobile Thumbnails - Horizontal below main image */}
        <div className="flex gap-2 overflow-x-auto pb-2 px-2">
          {product.images.slice(0, 5).map((img, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className={`w-12 h-12 rounded border overflow-hidden flex-shrink-0 transition-all ${
                selectedImage === index
                  ? 'border-primary-action border-2'
                  : 'border-border'
              }`}
            >
              <img
                src={img}
                alt={`Vista ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
