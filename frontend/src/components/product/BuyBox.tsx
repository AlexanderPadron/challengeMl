import { Truck, RotateCcw, ShieldCheck, Award, ShoppingCart, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Product } from '@/hooks/products';
import { formatCurrency } from '@/utils';

interface BuyBoxProps {
  product: Product;
}

export const BuyBox = ({ product }: BuyBoxProps) => {
  return (
    <div className="bg-card rounded-lg border border-border p-5 space-y-4">
      {/* Promo Banner */}
      <div className="bg-foreground text-card text-xs font-medium px-3 py-1.5 rounded inline-block">
        LLEGA RÁPIDO PARA SAN VALENTÍN
      </div>

      {/* Shipping info */}
      <div className="space-y-1">
        <p className="text-shipping font-medium">
          {product.shipping.estimatedDelivery}{' '}
          <span className="text-foreground font-normal">por ser tu primera compra</span>
        </p>
        <a href="#" className="text-sm text-primary-action hover:underline">
          Más detalles y formas de entrega
        </a>
      </div>

      {/* Stock */}
      <div className="space-y-2 pt-2">
        <div className="flex items-center gap-2">
          <p className="text-base font-medium text-foreground">Stock disponible</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Almacenado y enviado por</span>
          {product.shipping.full && (
            <span className="bg-[hsl(var(--full-badge))] text-white text-xs font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5">
              <span className="text-yellow-300">⚡</span> FULL
            </span>
          )}
        </div>
      </div>

      {/* Quantity */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-foreground">Cantidad:</span>
        <button className="flex items-center gap-1 text-sm text-foreground hover:text-primary-action">
          1 unidad
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        <span className="text-sm text-muted-foreground">(+{product.stock} disponibles)</span>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2 pt-2">
        <Button
          variant="mercado"
          size="lg"
          className="w-full rounded-md h-12 text-base font-normal"
        >
          Comprar ahora
        </Button>
        <Button
          variant="mercadoSecondary"
          size="lg"
          className="w-full rounded-md h-12 text-base font-normal"
        >
          <ShoppingCart className="w-5 h-5 mr-2" />
          Agregar al carrito
        </Button>
      </div>

      {/* Official Store */}
      <div className="flex items-center gap-3 pt-3 border-t border-border">
        <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center overflow-hidden">
          <img
            src={product.seller.logo}
            alt={product.seller.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <div className="flex items-center gap-1">
            <span className="text-sm text-foreground">Tienda oficial</span>
            <a
              href="#"
              className="text-sm text-primary-action font-medium hover:underline flex items-center gap-1"
            >
              {product.seller.name}
              <Check className="w-4 h-4 text-primary-action" />
            </a>
          </div>
          <p className="text-sm text-muted-foreground">{product.seller.sales} ventas</p>
        </div>
      </div>

      {/* Benefits */}
      <div className="space-y-3 pt-2">
        <div className="flex items-start gap-3">
          <RotateCcw className="w-5 h-5 text-primary-action mt-0.5 flex-shrink-0" />
          <div>
            <a href="#" className="text-sm text-primary-action hover:underline">
              Devolución gratis.
            </a>
            <span className="text-sm text-foreground"> Tienes 30 días desde que lo recibes.</span>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-primary-action mt-0.5 flex-shrink-0" />
          <div>
            <a href="#" className="text-sm text-primary-action hover:underline">
              Compra Protegida.
            </a>
            <span className="text-sm text-foreground">
              {' '}
              Recibe el producto que esperabas o te devolvemos tu dinero.
            </span>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Award className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />
          <span className="text-sm text-foreground">12 meses de garantía de fábrica.</span>
        </div>
      </div>

      {/* Store Banner */}
      <div className="mt-4 rounded-lg overflow-hidden border border-border">
        <div className="h-20 bg-gradient-to-r from-blue-900 to-blue-700 flex items-center justify-center">
          <span className="text-white text-2xl font-bold tracking-wider">{product.seller.name.toUpperCase()}</span>
        </div>
        <div className="p-3 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-medium text-foreground">{product.seller.name}</span>
            <Button variant="outline" size="sm" className="h-7 text-xs rounded-md">
              Seguir
            </Button>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-xs text-muted-foreground">Tienda oficial de Mercado Libre</span>
            <Check className="w-3 h-3 text-primary-action" />
          </div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span>
              <span className="font-medium text-foreground">{product.seller.followers}</span> Seguidores
            </span>
            <span>
              <span className="font-medium text-foreground">{product.seller.products}</span> Productos
            </span>
          </div>

          {/* MercadoLíder */}
          <div className="pt-2 border-t border-border">
            <div className="flex items-center gap-1">
              <Award className="w-4 h-4 text-shipping" />
              <span className="text-sm text-shipping font-medium">MercadoLíder Platinum</span>
            </div>
            <p className="text-xs text-muted-foreground">¡Uno de los mejores del sitio!</p>

            {/* Reputation bar */}
            <div className="flex gap-0.5 mt-2">
              <div className="h-1.5 flex-1 bg-red-500 rounded-l" />
              <div className="h-1.5 flex-1 bg-orange-500" />
              <div className="h-1.5 flex-1 bg-yellow-500" />
              <div className="h-1.5 flex-1 bg-lime-500" />
              <div className="h-1.5 flex-1 bg-green-500 rounded-r" />
            </div>

            {/* Stats */}
            <div className="flex justify-between mt-3 text-center">
              <div>
                <p className="text-sm font-medium text-foreground">{product.seller.sales}</p>
                <p className="text-xs text-muted-foreground">Ventas</p>
              </div>
              <div>
                <Truck className="w-5 h-5 mx-auto text-shipping" />
                <p className="text-xs text-muted-foreground">Buena atención</p>
              </div>
              <div>
                <div className="w-5 h-5 mx-auto text-shipping flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                </div>
                <p className="text-xs text-muted-foreground">Entrega a tiempo</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
