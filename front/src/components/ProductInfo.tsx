import { Heart, Star, Check } from "lucide-react";

const ProductInfo = () => {
  return (
    <div className="space-y-4">
      {/* Official Store Link */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
            <span className="text-xs font-bold">M</span>
          </div>
          <a href="#" className="text-sm text-primary-action hover:underline flex items-center gap-1">
            Visita la Tienda oficial de Samsung
            <Check className="w-4 h-4 text-primary-action" />
          </a>
        </div>
      </div>

      {/* Condition & Sales */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Nuevo <span className="mx-1">|</span> <span className="text-muted-foreground">+500 vendidos</span>
        </p>
        <button className="p-2 hover:bg-muted rounded-full transition-colors">
          <Heart className="w-6 h-6 text-primary-action" />
        </button>
      </div>

      {/* Bestseller Badge */}
      <div className="flex items-center gap-2">
        <span className="bg-[hsl(24,100%,50%)] text-white text-xs font-semibold px-2 py-1 rounded">
          MÁS VENDIDO
        </span>
        <span className="text-sm text-primary-action">15º en Celulares y Smartphones</span>
      </div>

      {/* Title */}
      <h1 className="text-[22px] font-normal text-foreground leading-tight">
        Samsung Galaxy A55 5G Dual SIM 256 GB azul oscuro 8 GB RAM
      </h1>

      {/* Rating */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-foreground">4.7</span>
        <div className="flex items-center">
          {[1, 2, 3, 4].map((i) => (
            <Star key={i} className="w-4 h-4 fill-primary-action text-primary-action" />
          ))}
          <Star className="w-4 h-4 fill-primary-action/50 text-primary-action" />
        </div>
        <span className="text-sm text-muted-foreground">(210)</span>
      </div>

      {/* Price Section */}
      <div className="space-y-1">
        <p className="text-lg text-muted-foreground line-through">$ 599.990</p>
        <div className="flex items-baseline gap-3">
          <span className="text-[36px] font-normal text-foreground">
            $ 439.000
          </span>
          <span className="text-lg font-medium text-[hsl(var(--discount))]">27% OFF</span>
        </div>
        <p className="text-lg text-primary-action">
          12 cuotas de $ 36.583 <span className="text-[hsl(var(--discount))]">sin interés</span>
        </p>
        <a href="#" className="text-sm text-primary-action hover:underline">
          Ver los medios de pago
        </a>
      </div>

      {/* Color Selector */}
      <div className="space-y-2 pt-2">
        <p className="text-sm text-foreground">
          Color: <span className="font-medium">Azul oscuro</span>
        </p>
        <div className="flex gap-2">
          <button className="w-10 h-10 rounded-full border-2 border-primary-action bg-[#1a1a2e] overflow-hidden" />
          <button className="w-10 h-10 rounded-full border border-border bg-gray-200 overflow-hidden hover:border-muted-foreground" />
          <button className="w-10 h-10 rounded-full border border-border bg-purple-900 overflow-hidden hover:border-muted-foreground" />
        </div>
      </div>

      {/* What you need to know */}
      <div className="pt-4 space-y-3">
        <h3 className="text-base font-medium text-foreground">
          Lo que tienes que saber de este producto
        </h3>
        <ul className="space-y-2 text-sm text-foreground">
          <li className="flex items-start gap-2">
            <span className="text-foreground">•</span>
            <span>Memoria RAM: 8 GB.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-foreground">•</span>
            <span>Dispositivo desbloqueado para que elijas la compañía telefónica que prefieras.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-foreground">•</span>
            <span>Compatible con redes 5G.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-foreground">•</span>
            <span>Pantalla de 6.6".</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-foreground">•</span>
            <span>Memoria interna de 256GB.</span>
          </li>
        </ul>
        <a href="#" className="text-sm text-primary-action hover:underline inline-block">
          Ver características
        </a>
      </div>
    </div>
  );
};

export default ProductInfo;
