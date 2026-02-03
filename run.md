# Cómo ejecutar el proyecto

## Prerrequisitos

- Python 3.11+
- Node.js 18+
- pnpm (recomendado) o npm/yarn

---

## Backend

### 1. Activar entorno virtual

**Linux/Mac:**
```bash
cd back
source venv/bin/activate
```

**Windows:**
```bash
cd back
venv\Scripts\activate
```

### 2. Instalar dependencias (si es necesario)

```bash
pip install -r requirements.txt
```

### 3. Ejecutar servidor

```bash
cd backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 4. Verificar que funciona

Visitar: http://localhost:8000/docs

Deberías ver la documentación Swagger con los endpoints disponibles.

### 5. Ejecutar tests

```bash
cd back
source venv/bin/activate
pytest --cov=app --cov-report=term-missing
```

**Resultado esperado:** 20 tests passed, cobertura >= 96%

---

## Frontend

### 1. Instalar dependencias

```bash
cd front
pnpm install
```

### 2. Ejecutar en modo desarrollo

```bash
pnpm dev
```

### 3. Abrir en navegador

Visitar: http://localhost:4500

Deberías ver la página de detalle del producto con datos del backend.

### 4. Ejecutar tests

```bash
pnpm test
```

### 5. Build para producción

```bash
pnpm build
```

Los archivos de producción se generarán en la carpeta `dist/`.

---

## Ejecución simultánea (Desarrollo)

Para trabajar en el proyecto completo, necesitas ejecutar ambos servicios:

### Terminal 1 - Backend:

```bash
cd /home/alexander/Apps/Develop/challengeMl/back/backend
source ../venv/bin/activate
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Terminal 2 - Frontend:

```bash
cd /home/alexander/Apps/Develop/challengeMl/front
pnpm dev
```

---

## Endpoints disponibles

### Backend

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | http://localhost:8000/health | Health check |
| GET | http://localhost:8000/api/products/{product_id} | Detalle de producto |
| GET | http://localhost:8000/docs | Documentación Swagger UI |
| GET | http://localhost:8000/openapi.json | OpenAPI schema |

### Productos de prueba

Los siguientes IDs están disponibles en el archivo `back/backend/data/items.json`:

- `MLA123456789` - Samsung Galaxy A55 5G
- `MLA987654321` - Sony WH-1000XM5 Auriculares
- `MLA555666777` - Notebook Dell Inspiron 15

---

## Solución de problemas

### Error: "No module named 'fastapi'"

Asegúrate de activar el entorno virtual antes de ejecutar:
```bash
source back/venv/bin/activate
```

### Error de CORS

El backend ya tiene CORS configurado para permitir todas las origines en desarrollo. Si ves errores de CORS, verifica que el backend esté corriendo en el puerto 8000.

### Error: "Cannot find module"

Asegúrate de haber instalado las dependencias:
```bash
cd front
pnpm install
```

### Puerto 8000 ocupado

Si el puerto 8000 está en uso, puedes cambiarlo:
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8001
```

Y actualizar la URL en el frontend en `front/src/hooks/products/useProduct.ts`:
```typescript
const API_BASE_URL = 'http://localhost:8001';
```

---

## Estructura del proyecto

```
challengeMl/
├── back/
│   ├── backend/
│   │   ├── app/
│   │   │   ├── main.py           # Entry point FastAPI
│   │   │   ├── models.py         # Modelos Pydantic
│   │   │   └── repository.py     # Repository pattern
│   │   ├── data/
│   │   │   └── items.json        # Datos de productos
│   │   └── tests/
│   │       ├── test_api.py       # Tests de API
│   │       └── test_repository.py # Tests de repository
│   └── venv/                     # Entorno virtual Python
├── front/
│   ├── src/
│   │   ├── components/           # Componentes React
│   │   ├── hooks/                # Custom hooks
│   │   ├── pages/                # Páginas
│   │   └── test/                 # Tests
│   ├── package.json
│   └── vite.config.ts
├── DOCUMENTATION.md              # Documentación del proyecto
└── run.md                        # Este archivo
```

---

## Comandos útiles

### Backend

```bash
# Activar venv
source back/venv/bin/activate

# Ejecutar tests con cobertura
pytest --cov=app --cov-report=html

# Ver logs en tiempo real
uvicorn app.main:app --reload --log-level debug
```

### Frontend

```bash
# Instalar dependencias
pnpm install

# Modo desarrollo
pnpm dev

# Tests en modo watch
pnpm test:watch

# Linting
pnpm lint

# Build producción
pnpm build

# Preview del build
pnpm preview
```
