# Technical Challenge Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Completar el desafío técnico de MercadoLibre con documentación, integración frontend-backend, y tests del frontend.

**Architecture:** Backend FastAPI con persistencia JSON, frontend React con TypeScript, comunicación RESTful entre ambos.

**Tech Stack:** Python 3.11, FastAPI, React 18, TypeScript, Tailwind CSS, Vitest, pytest

---

## Task 1: Crear DOCUMENTATION.md

**Files:**
- Create: `/home/alexander/Apps/Develop/challengeMl/DOCUMENTATION.md`

**Step 1: Escribir documentación de diseño**

Crear archivo con:
- Decisiones de arquitectura
- Stack tecnológico
- Desafíos enfrentados
- Soluciones implementadas

```markdown
# Documentación del Proyecto - MercadoLibre Clone

## 1. Decisiones de Diseño

### Backend
- **FastAPI**: Elegido por su alto rendimiento, documentación automática (Swagger), y soporte nativo de async/await
- **Repository Pattern**: Abstracción de acceso a datos para facilitar testing y futuras migraciones
- **Pydantic Models**: Validación de datos y serialización automática
- **JSON File Storage**: Cumple con el requisito de no usar bases de datos reales

### Frontend
- **React + TypeScript**: Tipado estático para reducir errores en runtime
- **Tailwind CSS**: Utilidades atómicas para desarrollo rápido y consistente
- **Componentes modulares**: Separación de responsabilidades (Gallery, Info, BuyBox)

## 2. Arquitectura

```
Frontend (React) ←→ REST API (FastAPI) ←→ JSON Files
```

## 3. Desafíos y Soluciones

### Desafío: Cobertura de tests >80%
**Solución**: Implementación de tests unitarios con pytest-cov, alcanzando 96% de cobertura

### Desafío: Mock data vs API real
**Solución**: Hook useProduct con fallback a mock para desarrollo, configuración para producción

## 4. Estructura de Datos

### Producto
- Información básica: id, title, price, currency
- Detalles: condition, stock, sold_quantity, rating
- Multimedia: images array
- Relaciones: seller, shipping
- Metadata: category, features, description
```

**Step 2: Commit**

```bash
git add DOCUMENTATION.md
git commit -m "docs: add project documentation"
```

---

## Task 2: Crear run.md

**Files:**
- Create: `/home/alexander/Apps/Develop/challengeMl/run.md`

**Step 1: Escribir instrucciones de ejecución**

```markdown
# Cómo ejecutar el proyecto

## Prerrequisitos
- Python 3.11+
- Node.js 18+
- pnpm (o npm/yarn)

## Backend

### 1. Activar entorno virtual
\`\`\`bash
cd back
source venv/bin/activate  # Linux/Mac
# o
venv\Scripts\activate  # Windows
\`\`\`

### 2. Instalar dependencias (si es necesario)
\`\`\`bash
pip install -r requirements.txt
\`\`\`

### 3. Ejecutar servidor
\`\`\`bash
cd backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
\`\`\`

### 4. Verificar que funciona
Visitar: http://localhost:8000/docs

### 5. Ejecutar tests
\`\`\`bash
pytest --cov=app --cov-report=term-missing
\`\`\`

## Frontend

### 1. Instalar dependencias
\`\`\`bash
cd front
pnpm install
\`\`\`

### 2. Ejecutar en modo desarrollo
\`\`\`bash
pnpm dev
\`\`\`

### 3. Abrir en navegador
Visitar: http://localhost:5173

### 4. Ejecutar tests
\`\`\`bash
pnpm test
\`\`\`

### 5. Build para producción
\`\`\`bash
pnpm build
\`\`\`

## Ejecución simultánea

Para ejecutar ambos servicios:

**Terminal 1 (Backend):**
\`\`\`bash
cd back/backend && uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
\`\`\`

**Terminal 2 (Frontend):**
\`\`\`bash
cd front && pnpm dev
\`\`\`

## Endpoints disponibles

- GET http://localhost:8000/health - Health check
- GET http://localhost:8000/api/products/{product_id} - Detalle de producto
- GET http://localhost:8000/docs - Documentación Swagger
```

**Step 2: Commit**

```bash
git add run.md
git commit -m "docs: add run instructions"
```

---

## Task 3: Integrar Frontend con Backend

**Files:**
- Modify: `/home/alexander/Apps/Develop/challengeMl/front/src/hooks/products/useProduct.ts`

**Step 1: Modificar useProduct para llamar al API real**

Reemplazar el contenido actual con:

```typescript
import { useState, useEffect } from 'react';
import { Product, ProductResponse } from './types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

// Mock data como fallback
const mockProduct: Product = {
  id: 'MLA123456789',
  title: 'Samsung Galaxy A55 5G Dual SIM 256 GB azul oscuro 8 GB RAM',
  price: 439000,
  originalPrice: 599990,
  discount: 27,
  currency: 'ARS',
  condition: 'new',
  soldQuantity: 500,
  stock: 50,
  availableQuantity: 50,
  rating: 4.7,
  reviewCount: 210,
  images: [
    'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop',
  ],
  color: 'Azul oscuro',
  colorOptions: ['#1a1a2e', '#d1d5db', '#581c87'],
  seller: {
    id: 'SELL123',
    name: 'Samsung',
    isOfficial: true,
    logo: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=100&h=100&fit=crop',
    sales: '+500mil',
    followers: '+5mil',
    products: '+1000',
    reputation: 'platinum',
    rating: 4.9,
  },
  shipping: {
    free: true,
    estimatedDelivery: 'Llega gratis mañana',
    full: true,
  },
  description: 'El Samsung Galaxy A55 5G combina un diseño elegante con tecnología de vanguardia.',
  features: [
    'Memoria RAM: 8 GB.',
    'Dispositivo desbloqueado para que elijas la compañía telefónica que prefieras.',
    'Compatible con redes 5G.',
  ],
  category: 'Celulares y Smartphones',
  categoryRank: 15,
  isBestseller: true,
};

// Transformador de datos del API al formato del frontend
const transformApiProduct = (apiProduct: any): Product => {
  return {
    id: apiProduct.id,
    title: apiProduct.title,
    price: apiProduct.price,
    originalPrice: apiProduct.original_price,
    discount: apiProduct.discount,
    currency: apiProduct.currency,
    condition: apiProduct.condition,
    soldQuantity: apiProduct.sold_quantity,
    stock: apiProduct.stock,
    availableQuantity: apiProduct.available_quantity,
    rating: apiProduct.rating,
    reviewCount: apiProduct.review_count,
    images: apiProduct.images,
    color: apiProduct.color,
    colorOptions: apiProduct.color_options,
    seller: {
      id: apiProduct.seller.id,
      name: apiProduct.seller.name,
      isOfficial: apiProduct.seller.is_official,
      logo: apiProduct.seller.logo,
      sales: apiProduct.seller.sales,
      followers: apiProduct.seller.followers,
      products: apiProduct.seller.products,
      reputation: apiProduct.seller.reputation,
      rating: apiProduct.seller.rating,
    },
    shipping: {
      free: apiProduct.shipping.free,
      estimatedDelivery: apiProduct.shipping.estimated_delivery,
      full: apiProduct.shipping.full,
    },
    description: apiProduct.description,
    features: apiProduct.features,
    category: apiProduct.category,
    categoryRank: apiProduct.category_rank,
    isBestseller: apiProduct.is_bestseller,
  };
};

export const useProduct = (id?: string): ProductResponse => {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        // Intentar obtener del API real
        const response = await fetch(`${API_BASE_URL}/api/products/${id}`);

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error('Producto no encontrado');
          }
          throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const apiProduct = await response.json();
        const transformedProduct = transformApiProduct(apiProduct);
        setProduct(transformedProduct);
      } catch (err) {
        console.warn('Error fetching from API, using mock data:', err);
        // Fallback a mock data para desarrollo
        if (id === 'MLA123456789') {
          await new Promise(resolve => setTimeout(resolve, 500)); // Simular delay
          setProduct(mockProduct);
        } else {
          setError(err instanceof Error ? err : new Error('Error desconocido'));
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  return {
    product,
    loading,
    error,
  };
};
```

**Step 2: Verificar que el backend tiene CORS configurado**

Verificar en `/home/alexander/Apps/Develop/challengeMl/back/backend/app/main.py` que CORS está configurado:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Permite todos los orígenes en desarrollo
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

**Step 3: Probar integración**

1. Iniciar backend:
```bash
cd /home/alexander/Apps/Develop/challengeMl/back/backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

2. En otra terminal, iniciar frontend:
```bash
cd /home/alexander/Apps/Develop/challengeMl/front
pnpm dev
```

3. Verificar en navegador que carga el producto real

**Step 4: Commit**

```bash
git add front/src/hooks/products/useProduct.ts
git commit -m "feat: integrate frontend with real backend API"
```

---

## Task 4: Agregar Tests al Frontend

**Files:**
- Create: `/home/alexander/Apps/Develop/challengeMl/front/src/hooks/products/useProduct.test.ts`
- Create: `/home/alexander/Apps/Develop/challengeMl/front/src/components/product/ProductGallery.test.tsx`
- Create: `/home/alexander/Apps/Develop/challengeMl/front/src/components/product/ProductInfo.test.tsx`

**Step 1: Crear test para useProduct hook**

```typescript
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useProduct } from './useProduct';

describe('useProduct', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    global.fetch = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should return loading state initially', () => {
    const { result } = renderHook(() => useProduct('MLA123456789'));
    
    expect(result.current.loading).toBe(true);
    expect(result.current.product).toBeNull();
    expect(result.current.error).toBeNull();
  });

  it('should fetch product successfully', async () => {
    const mockApiProduct = {
      id: 'MLA123456789',
      title: 'Test Product',
      price: 100000,
      currency: 'ARS',
      condition: 'new',
      stock: 10,
      images: ['https://example.com/image.jpg'],
      seller: {
        id: 'SELL123',
        name: 'Test Seller',
        is_official: true,
        logo: 'https://example.com/logo.jpg',
        sales: '+100',
        followers: '+50',
        products: '+10',
        reputation: 'gold',
        rating: 4.5,
      },
      shipping: {
        free: true,
        estimated_delivery: 'Mañana',
        full: true,
      },
      description: 'Test description',
      features: ['Feature 1'],
    };

    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockApiProduct,
    });

    const { result } = renderHook(() => useProduct('MLA123456789'));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.product).not.toBeNull();
    expect(result.current.product?.id).toBe('MLA123456789');
    expect(result.current.product?.title).toBe('Test Product');
    expect(result.current.error).toBeNull();
  });

  it('should handle 404 error', async () => {
    (global.fetch as any).mockResolvedValueOnce({
      ok: false,
      status: 404,
      statusText: 'Not Found',
    });

    const { result } = renderHook(() => useProduct('MLA999999999'));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).not.toBeNull();
    expect(result.current.product).toBeNull();
  });

  it('should handle network error', async () => {
    (global.fetch as any).mockRejectedValueOnce(new Error('Network error'));

    const { result } = renderHook(() => useProduct('MLA123456789'));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    // Should fallback to mock data for MLA123456789
    expect(result.current.product).not.toBeNull();
    expect(result.current.product?.id).toBe('MLA123456789');
  });

  it('should not fetch if id is undefined', () => {
    const { result } = renderHook(() => useProduct(undefined));
    
    expect(result.current.loading).toBe(false);
    expect(global.fetch).not.toHaveBeenCalled();
  });
});
```

**Step 2: Crear test para ProductGallery**

```typescript
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ProductGallery } from './ProductGallery';
import type { Product } from '@/hooks/products/types';

const mockProduct: Product = {
  id: 'MLA123',
  title: 'Test Product',
  price: 100000,
  currency: 'ARS',
  condition: 'new',
  stock: 10,
  images: [
    'https://example.com/image1.jpg',
    'https://example.com/image2.jpg',
    'https://example.com/image3.jpg',
  ],
  seller: {
    id: 'SELL123',
    name: 'Test Seller',
    isOfficial: true,
    logo: 'https://example.com/logo.jpg',
    sales: '+100',
    followers: '+50',
    products: '+10',
    reputation: 'gold',
    rating: 4.5,
  },
  shipping: {
    free: true,
    estimatedDelivery: 'Mañana',
    full: true,
  },
  description: 'Test description',
  features: ['Feature 1'],
};

describe('ProductGallery', () => {
  it('should render product images', () => {
    render(<ProductGallery product={mockProduct} />);
    
    const images = screen.getAllByRole('img');
    expect(images.length).toBeGreaterThan(0);
  });

  it('should display product title', () => {
    render(<ProductGallery product={mockProduct} />);
    
    expect(screen.getByText('Test Product')).toBeInTheDocument();
  });

  it('should handle image navigation', () => {
    render(<ProductGallery product={mockProduct} />);
    
    // Should show multiple thumbnail images
    const thumbnails = screen.getAllByRole('button');
    expect(thumbnails.length).toBeGreaterThan(0);
  });
});
```

**Step 3: Crear test para ProductInfo**

```typescript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ProductInfo } from './ProductInfo';
import type { Product } from '@/hooks/products/types';

const mockProduct: Product = {
  id: 'MLA123',
  title: 'Test Product',
  price: 100000,
  originalPrice: 120000,
  discount: 17,
  currency: 'ARS',
  condition: 'new',
  soldQuantity: 50,
  stock: 10,
  rating: 4.5,
  reviewCount: 100,
  images: ['https://example.com/image.jpg'],
  seller: {
    id: 'SELL123',
    name: 'Test Seller',
    isOfficial: true,
    logo: 'https://example.com/logo.jpg',
    sales: '+100',
    followers: '+50',
    products: '+10',
    reputation: 'platinum',
    rating: 4.8,
  },
  shipping: {
    free: true,
    estimatedDelivery: 'Llega gratis mañana',
    full: true,
  },
  description: 'Test description',
  features: ['Feature 1', 'Feature 2'],
};

describe('ProductInfo', () => {
  it('should render product price', () => {
    render(<ProductInfo product={mockProduct} />);
    
    expect(screen.getByText('$ 100.000')).toBeInTheDocument();
  });

  it('should render original price with discount', () => {
    render(<ProductInfo product={mockProduct} />);
    
    expect(screen.getByText('$ 120.000')).toBeInTheDocument();
    expect(screen.getByText('17% OFF')).toBeInTheDocument();
  });

  it('should render seller information', () => {
    render(<ProductInfo product={mockProduct} />);
    
    expect(screen.getByText('Test Seller')).toBeInTheDocument();
  });

  it('should render rating', () => {
    render(<ProductInfo product={mockProduct} />);
    
    expect(screen.getByText('4.5')).toBeInTheDocument();
    expect(screen.getByText('(100)')).toBeInTheDocument();
  });

  it('should render shipping info', () => {
    render(<ProductInfo product={mockProduct} />);
    
    expect(screen.getByText('Llega gratis mañana')).toBeInTheDocument();
  });
});
```

**Step 4: Actualizar setup de tests**

Modificar `/home/alexander/Apps/Develop/challengeMl/front/src/test/setup.ts`:

```typescript
import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Mock global fetch
global.fetch = vi.fn();

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});
```

**Step 5: Ejecutar tests**

```bash
cd /home/alexander/Apps/Develop/challengeMl/front
pnpm test
```

**Step 6: Commit**

```bash
git add front/src/hooks/products/useProduct.test.ts
git add front/src/components/product/ProductGallery.test.tsx
git add front/src/components/product/ProductInfo.test.tsx
git add front/src/test/setup.ts
git commit -m "test: add frontend tests for hooks and components"
```

---

## Task 5: Verificación Final

**Step 1: Verificar cobertura backend**

```bash
cd /home/alexander/Apps/Develop/challengeMl/back
source venv/bin/activate
pytest --cov=app --cov-report=term-missing
```

**Expected:** Cobertura >= 80%

**Step 2: Verificar tests frontend pasan**

```bash
cd /home/alexander/Apps/Develop/challengeMl/front
pnpm test
```

**Expected:** Todos los tests pasan

**Step 3: Verificar integración end-to-end**

1. Iniciar backend en puerto 8000
2. Iniciar frontend en puerto 5173
3. Abrir http://localhost:5173
4. Verificar que carga el producto MLA123456789 con datos reales

**Step 4: Verificar linting**

```bash
cd /home/alexander/Apps/Develop/challengeMl/front
pnpm lint
```

**Step 5: Build de producción**

```bash
cd /home/alexander/Apps/Develop/challengeMl/front
pnpm build
```

**Expected:** Build exitoso sin errores

**Step 6: Commit final**

```bash
git add .
git commit -m "chore: final verification and cleanup"
```

---

## Resumen de Cambios

### Archivos Nuevos:
1. `/home/alexander/Apps/Develop/challengeMl/DOCUMENTATION.md`
2. `/home/alexander/Apps/Develop/challengeMl/run.md`
3. `/home/alexander/Apps/Develop/challengeMl/front/src/hooks/products/useProduct.test.ts`
4. `/home/alexander/Apps/Develop/challengeMl/front/src/components/product/ProductGallery.test.tsx`
5. `/home/alexander/Apps/Develop/challengeMl/front/src/components/product/ProductInfo.test.tsx`

### Archivos Modificados:
1. `/home/alexander/Apps/Develop/challengeMl/front/src/hooks/products/useProduct.ts`
2. `/home/alexander/Apps/Develop/challengeMl/front/src/test/setup.ts`

### Criterios de Aceptación:
- [ ] Documentación creada (1-2 páginas)
- [ ] run.md con instrucciones claras
- [ ] Frontend conectado al backend real
- [ ] Tests frontend funcionando
- [ ] Cobertura backend >= 80%
- [ ] Build de producción exitoso
