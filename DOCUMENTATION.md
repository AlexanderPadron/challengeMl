# Documentación del Proyecto - MercadoLibre Clone

## 1. Decisiones de Diseño

### Backend
- **FastAPI**: Elegido por su alto rendimiento, documentación automática (Swagger), y soporte nativo de async/await. Permite crear APIs RESTful de manera rápida y eficiente.
- **Repository Pattern**: Abstracción de acceso a datos que facilita el testing unitario y permite cambiar la fuente de datos en el futuro sin modificar la lógica de negocio.
- **Pydantic Models**: Validación de datos en runtime y serialización automática, reduciendo errores de tipo y garantizando la integridad de los datos.
- **JSON File Storage**: Cumple con el requisito explícito de no usar bases de datos reales, manteniendo la simplicidad del proyecto.

### Frontend
- **React + TypeScript**: Framework moderno con tipado estático que reduce errores en runtime y mejora la experiencia de desarrollo con autocompletado y refactoring seguro.
- **Tailwind CSS**: Framework de utilidades CSS que permite desarrollo rápido y consistente sin necesidad de escribir CSS custom.
- **Componentes modulares**: Separación de responsabilidades en componentes reutilizables (ProductGallery, ProductInfo, BuyBox, ProductDescription) facilitando el mantenimiento y testing.
- **Custom Hooks**: Lógica de fetching de datos encapsulada en hooks reutilizables (useProduct) separando la lógica de presentación.

## 2. Arquitectura

```
┌─────────────────┐     HTTP/REST      ┌──────────────────┐     File I/O     ┌─────────────┐
│   Frontend      │ ←────────────────→ │     Backend      │ ←──────────────→ │  JSON Files │
│  (React + TS)   │                    │   (FastAPI)      │                  │             │
└─────────────────┘                    └──────────────────┘                  └─────────────┘
       │                                        │
       │                                        │
       ▼                                        ▼
  - ProductGallery                        - /api/products/{id}
  - ProductInfo                           - /health
  - BuyBox                                - Error handling
  - ProductDescription                    - CORS enabled
```

### Flujo de Datos
1. El frontend solicita datos del producto mediante el hook `useProduct`
2. El backend recibe la petición en el endpoint `/api/products/{product_id}`
3. El repository busca el producto en el archivo JSON
4. Los datos se transforman y devuelven al frontend
5. El frontend renderiza los componentes con los datos recibidos

### Endpoints API
- `GET /api/products` - Obtiene todos los productos
- `GET /api/products/{product_id}` - Obtiene un producto específico
- `GET /health` - Health check del servicio

### Productos Disponibles
- **MLA123456789** - Samsung Galaxy A55 5G
- **MLA987654321** - Sony WH-1000XM5
- **MLA555666777** - Dell Inspiron 15
- **MLA111222333** - iPad Pro 12.9 M2
- **MLA444555666** - Nintendo Switch OLED

## 3. Desafíos Enfrentados y Soluciones

### Desafío 1: Cobertura de tests >80%
**Problema**: Requisito explícito de mantener al menos 80% de cobertura de código.

**Solución**: 
- Implementación de tests unitarios con pytest-cov
- Tests para el repository (carga de datos, búsquedas, manejo de errores)
- Tests para modelos Pydantic (validaciones)
- Tests de integración con pytest-bdd usando Gherkin

**Resultado**: 96% de cobertura alcanzada, superando el requisito mínimo.

### Desafío 2: Mock data vs API real
**Problema**: Durante desarrollo se necesita trabajar sin el backend levantado, pero en producción debe conectar con el API real.

**Solución**:
- Implementación de fallback en el hook `useProduct`
- Intento primero de conectar con el API real
- Si falla (red no disponible, error 404, etc.), usa mock data para desarrollo
- Configuración mediante variables de entorno para diferentes entornos

### Desafío 3: Transformación de datos entre backend y frontend
**Problema**: El backend usa snake_case (convención Python) mientras el frontend usa camelCase (convención JavaScript/TypeScript).

**Solución**:
- Función `transformApiProduct` que mapea los campos del API al formato del frontend
- Conversión de `is_official` → `isOfficial`, `sold_quantity` → `soldQuantity`, etc.
- Tipado estricto en TypeScript para garantizar consistencia

### Desafío 4: Manejo de errores graceful
**Problema**: La aplicación no debe crashear si el backend no está disponible o el producto no existe.

**Solución**:
- Estados de error en el hook useProduct
- Componente ErrorState para mostrar mensajes amigables
- Estados de loading con skeleton screens
- Fallback a datos mock cuando el API falla

## 4. Estructura de Datos

### Producto (Backend - Python/Pydantic)
```python
{
  "id": str,                    # Identificador único (ej: MLA123456789)
  "title": str,                 # Título del producto
  "price": int,                 # Precio actual en centavos
  "original_price": Optional[int],  # Precio original para mostrar descuento
  "discount": Optional[int],    # Porcentaje de descuento
  "currency": str,              # Código ISO (ARS, USD, etc.)
  "condition": Literal["new", "used"],
  "sold_quantity": Optional[int],
  "stock": int,
  "available_quantity": Optional[int],
  "rating": Optional[float],    # 0-5 estrellas
  "review_count": Optional[int],
  "images": List[HttpUrl],      # URLs de imágenes
  "color": Optional[str],
  "color_options": Optional[List[str]],  # Códigos hex
  "seller": Seller,             # Información del vendedor
  "shipping": Shipping,         # Información de envío
  "description": str,           # Descripción HTML/texto
  "features": List[str],        # Características/bullet points
  "category": Optional[str],
  "category_rank": Optional[int],
  "is_bestseller": Optional[bool],
  "characteristics": List[{      # Especificaciones técnicas
    "label": str,
    "value": str
  }]
}
```

### Seller (Vendedor)
```python
{
  "id": str,
  "name": str,
  "is_official": bool,          # Tienda oficial
  "logo": HttpUrl,              # URL del logo
  "sales": str,                 # Texto formateado (ej: "+500mil")
  "followers": str,
  "products": str,
  "reputation": Literal["platinum", "gold", "silver", "bronze"],
  "rating": float               # 0-5
}
```

### Shipping (Envío)
```python
{
  "free": bool,                 # Envío gratis
  "estimated_delivery": str,    # Texto estimado (ej: "Llega gratis mañana")
  "full": bool                  # Envío Full (MercadoLibre)
}
```

## 5. Stack Tecnológico

### Backend
- **Python 3.11**: Lenguaje principal
- **FastAPI 0.115**: Framework web async
- **Pydantic 2.10**: Validación de datos y modelos
- **Uvicorn**: Servidor ASGI
- **pytest + pytest-cov**: Testing y cobertura
- **pytest-bdd**: Testing BDD con Gherkin

### Frontend
- **React 18.3**: Biblioteca UI
- **TypeScript 5.8**: Tipado estático
- **Vite 5.4**: Build tool y dev server
- **Tailwind CSS 3.4**: Framework CSS
- **shadcn/ui**: Componentes UI base
- **Vitest 3.2**: Testing framework
- **React Testing Library**: Testing de componentes

## 6. Decisiones de UX/UI

### Diseño Responsive
- Layout de 3 columnas en desktop (imagen | info | compra)
- Layout apilado en mobile para mejor usabilidad
- Breakpoints: sm (640px), md (768px), lg (1024px)

### Estados de Carga
- Skeleton screens mientras se cargan los datos
- Transiciones suaves entre estados
- Feedback visual inmediato

### Manejo de Errores
- Mensajes claros y amigables
- Opción de reintentar
- No mostrar errores técnicos al usuario final

### Inspiración Visual
- Diseño inspirado en MercadoLibre Argentina
- Paleta de colores: Amarillo (#FFE600) como color primario
- Tipografía legible y jerarquía visual clara
- Espaciado consistente (sistema de 4px)

## 7. Próximos Pasos (Fuera de Scope)

Si se quisiera extender el proyecto:
- Implementar búsqueda de productos
- Agregar carrito de compras
- Sistema de autenticación de usuarios
- Reviews y ratings interactivos
- Página de listado de productos
- Filtros y ordenamiento
- Wishlist/favoritos
