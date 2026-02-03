"""
Main FastAPI application entry point.
Configures the API with CORS, routes, and Swagger documentation.
"""

from fastapi import FastAPI, HTTPException, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from typing import List

from app.models import (
    Product,
    ProductResponse,
    ErrorResponse,
    ErrorDetail,
    HealthResponse,
)
from app.repository import ProductRepository

app = FastAPI(
    title="MercadoLibre Products API",
    description="""
    API RESTful que simula el servicio de productos de MercadoLibre.
    
    ## Características
    
    * **Products**: Obtener detalles de productos por ID
    * **Health Check**: Verificar estado del servicio
    
    ## Tecnologías
    
    * FastAPI
    * Pydantic
    * JSON File Storage
    """,
    version="1.0.0",
    contact={"name": "API Support", "email": "api@example.com"},
    license_info={"name": "MIT", "url": "https://opensource.org/licenses/MIT"},
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize repository
product_repository = ProductRepository()


# Custom exception handler for HTTPException
@app.exception_handler(HTTPException)
async def http_exception_handler(request: Request, exc: HTTPException):
    """Handle HTTP exceptions and return proper JSON response."""
    if isinstance(exc.detail, dict) and "error" in exc.detail:
        # Custom error format
        return JSONResponse(status_code=exc.status_code, content=exc.detail)
    # Default error format
    return JSONResponse(
        status_code=exc.status_code,
        content={"error": {"code": "ERROR", "message": str(exc.detail)}},
    )


@app.get(
    "/health",
    response_model=HealthResponse,
    summary="Health Check",
    description="Verifica que el servicio esté funcionando correctamente.",
    tags=["Health"],
    status_code=status.HTTP_200_OK,
)
async def health_check() -> HealthResponse:
    """
    Endpoint para verificar el estado del servicio.

    Returns:
        HealthResponse: Estado actual del servicio
    """
    return HealthResponse(status="healthy", message="Service is running normally")


@app.get(
    "/api/products",
    response_model=List[ProductResponse],
    summary="Obtener todos los productos",
    description="""
    Obtiene la lista de todos los productos disponibles.
    
    - Retorna array con todos los productos
    """,
    tags=["Products"],
    status_code=status.HTTP_200_OK,
)
async def get_all_products() -> List[ProductResponse]:
    """
    Obtiene todos los productos.

    Returns:
        List[ProductResponse]: Lista de todos los productos
    """
    products = product_repository.get_all()

    return [
        ProductResponse(
            id=product.id,
            title=product.title,
            price=product.price,
            original_price=product.original_price,
            discount=product.discount,
            currency=product.currency,
            condition=product.condition,
            sold_quantity=product.sold_quantity,
            stock=product.stock,
            available_quantity=product.available_quantity,
            rating=product.rating,
            review_count=product.review_count,
            images=[str(img) for img in product.images],
            color=product.color,
            color_options=product.color_options,
            seller=product.seller.model_dump(),
            shipping=product.shipping.model_dump(),
            description=product.description,
            features=product.features,
            category=product.category,
            category_rank=product.category_rank,
            is_bestseller=product.is_bestseller,
            characteristics=[c.model_dump() for c in product.characteristics]
            if product.characteristics
            else None,
        )
        for product in products
    ]


@app.get(
    "/api/products/{product_id}",
    response_model=ProductResponse,
    summary="Obtener Producto por ID",
    description="""
    Obtiene los detalles completos de un producto específico.
    
    - **product_id**: Identificador único del producto (formato MLA + números)
    - Retorna 404 si el producto no existe
    """,
    tags=["Products"],
    status_code=status.HTTP_200_OK,
    responses={404: {"description": "Producto no encontrado", "model": ErrorResponse}},
)
async def get_product(product_id: str) -> ProductResponse:
    """
    Obtiene un producto por su ID.

    Args:
        product_id: Identificador único del producto

    Returns:
        ProductResponse: Detalles del producto solicitado

    Raises:
        HTTPException: 404 si el producto no existe
    """
    product = product_repository.get_by_id(product_id)

    if product is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={
                "error": {
                    "code": "PRODUCT_NOT_FOUND",
                    "message": "El producto no existe o fue eliminado",
                }
            },
        )

    # Convert Product model to ProductResponse format
    return ProductResponse(
        id=product.id,
        title=product.title,
        price=product.price,
        original_price=product.original_price,
        discount=product.discount,
        currency=product.currency,
        condition=product.condition,
        sold_quantity=product.sold_quantity,
        stock=product.stock,
        available_quantity=product.available_quantity,
        rating=product.rating,
        review_count=product.review_count,
        images=[str(img) for img in product.images],
        color=product.color,
        color_options=product.color_options,
        seller=product.seller.model_dump(),
        shipping=product.shipping.model_dump(),
        description=product.description,
        features=product.features,
        category=product.category,
        category_rank=product.category_rank,
        is_bestseller=product.is_bestseller,
        characteristics=[c.model_dump() for c in product.characteristics]
        if product.characteristics
        else None,
    )
