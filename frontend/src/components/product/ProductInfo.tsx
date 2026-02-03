import { useState } from 'react';
import { Heart, Star, Check } from 'lucide-react';
import { Product } from '@/hooks/products';
import { formatCurrency, formatInstallments } from '@/utils';
import PaymentModal from '@/components/PaymentModal';

interface ProductInfoProps {
  product: Product;
}

export const ProductInfo = ({ product }: ProductInfoProps) => {
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  return (
    <div className="space-y-4">
      {/* Official Store Link */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
            <span className="text-xs font-bold">M</span>
          </div>
          <a
            href="#"
            className="text-sm text-primary-action hover:underline flex items-center gap-1"
          >
            Visita la Tienda oficial de {product.seller.name}
            <Check className="w-4 h-4 text-primary-action" />
          </a>
        </div>
      </div>

      {/* Condition & Sales */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {product.condition === 'new' ? 'Nuevo' : 'Usado'}
          <span className="mx-1">|</span>
          <span className="text-muted-foreground">+{product.soldQuantity} vendidos</span>
        </p>
        <button className="p-2 hover:bg-muted rounded-full transition-colors">
          <Heart className="w-6 h-6 text-primary-action" />
        </button>
      </div>

      {/* Bestseller Badge */}
      {product.isBestseller && (
        <div className="flex items-center gap-2">
          <span className="bg-[hsl(24,100%,50%)] text-white text-xs font-semibold px-2 py-1 rounded">
            MÁS VENDIDO
          </span>
          <span className="text-sm text-primary-action">
            {product.categoryRank}º en {product.category}
          </span>
        </div>
      )}

      {/* Title */}
      <h1 className="text-[22px] font-normal text-foreground leading-tight">{product.title}</h1>

      {/* Rating */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-foreground">{product.rating}</span>
        <div className="flex items-center">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i <= Math.floor(product.rating)
                  ? 'fill-primary-action text-primary-action'
                  : i - 0.5 <= product.rating
                  ? 'fill-primary-action/50 text-primary-action'
                  : 'fill-muted text-muted'
              }`}
            />
          ))}
        </div>
        <span className="text-sm text-muted-foreground">({product.reviewCount})</span>
      </div>

      {/* Price Section */}
      <div className="space-y-1">
        {product.originalPrice && (
          <p className="text-lg text-muted-foreground line-through">
            {formatCurrency(product.originalPrice, product.currency)}
          </p>
        )}
        <div className="flex items-baseline gap-3">
          <span className="text-[36px] font-normal text-foreground">
            {formatCurrency(product.price, product.currency)}
          </span>
          {product.discount && (
            <span className="text-lg font-medium text-[hsl(var(--discount))]">
              {product.discount}% OFF
            </span>
          )}
        </div>
        <p className="text-lg text-primary-action">
          {formatInstallments(product.price, 12)}{' '}
          <span className="text-[hsl(var(--discount))]">sin interés</span>
        </p>
        <button
          onClick={() => setIsPaymentModalOpen(true)}
          className="text-sm text-primary-action hover:underline"
        >
          Ver los medios de pago
        </button>
      </div>

      {/* Color Selector */}
      <div className="space-y-2 pt-2">
        <p className="text-sm text-foreground">
          Color: <span className="font-medium">{product.color}</span>
        </p>
        <div className="flex gap-2">
          {product.colorOptions?.map((color, index) => (
            <button
              key={index}
              className={`w-10 h-10 rounded-full border-2 overflow-hidden ${
                index === 0 ? 'border-primary-action' : 'border-border hover:border-muted-foreground'
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      {/* What you need to know */}
      <div className="pt-4 space-y-3">
        <h3 className="text-base font-medium text-foreground">
          Lo que tienes que saber de este producto
        </h3>
        <ul className="space-y-2 text-sm text-foreground">
          {product.features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="text-foreground">•</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <a href="#" className="text-sm text-primary-action hover:underline inline-block">
          Ver características
        </a>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
      />
    </div>
  );
};
