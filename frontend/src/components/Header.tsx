import { Search } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-header sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center gap-6">
          {/* Logo placeholder */}
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-header-logo rounded-full flex items-center justify-center">
              <span className="text-header-logo-foreground font-bold text-lg">M</span>
            </div>
          </div>

          {/* Search bar */}
          <div className="flex-1 max-w-2xl">
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar productos, marcas y más..."
                className="w-full py-2.5 px-4 pr-12 rounded-sm bg-white text-foreground placeholder:text-muted-foreground focus:outline-none shadow-sm"
              />
              <button className="absolute right-0 top-0 h-full px-4 bg-muted/50 hover:bg-muted transition-colors border-l border-border">
                <Search className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>
          </div>

          {/* Spacer for additional nav items */}
          <div className="hidden md:flex items-center gap-4 text-sm text-header-foreground">
            <span className="cursor-pointer hover:underline">Crear cuenta</span>
            <span className="cursor-pointer hover:underline">Ingresar</span>
            <span className="cursor-pointer hover:underline">Mis compras</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
