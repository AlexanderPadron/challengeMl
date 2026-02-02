import { useState } from "react";

const productImages = [
  "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1512054502232-10a0a035d672?w=600&h=600&fit=crop",
];

const ImageGallery = () => {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <div className="flex gap-4">
      {/* Thumbnails - Vertical on left */}
      <div className="flex flex-col gap-2 flex-shrink-0">
        {productImages.map((img, index) => (
          <button
            key={index}
            onMouseEnter={() => setSelectedImage(index)}
            onClick={() => setSelectedImage(index)}
            className={`w-[70px] h-[70px] rounded border overflow-hidden transition-all ${
              selectedImage === index
                ? "border-primary-action border-2"
                : "border-border hover:border-primary-action"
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
            src={productImages[selectedImage]}
            alt="Producto principal"
            className="w-full h-full object-contain cursor-zoom-in"
          />
        </div>
      </div>
    </div>
  );
};

export default ImageGallery;
