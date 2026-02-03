"""
Pydantic models for the MercadoLibre Products API.
Defines request/response schemas with detailed examples for Swagger documentation.
"""

from typing import List, Literal, Optional
from pydantic import BaseModel, Field, HttpUrl


class Seller(BaseModel):
    """Seller information model."""

    id: str = Field(
        ...,
        description="Unique seller identifier",
        json_schema_extra={"example": "SELL123"},
    )
    name: str = Field(
        ..., description="Seller name", json_schema_extra={"example": "Samsung"}
    )
    is_official: bool = Field(
        ...,
        description="Whether this is an official store",
        json_schema_extra={"example": True},
    )
    logo: HttpUrl = Field(
        ...,
        description="Seller logo URL",
        json_schema_extra={"example": "https://example.com/samsung-logo.jpg"},
    )
    sales: str = Field(
        ..., description="Total sales text", json_schema_extra={"example": "+500mil"}
    )
    followers: str = Field(
        ..., description="Followers count text", json_schema_extra={"example": "+5mil"}
    )
    products: str = Field(
        ..., description="Products count text", json_schema_extra={"example": "+1000"}
    )
    reputation: Literal["platinum", "gold", "silver", "bronze"] = Field(
        ...,
        description="Seller reputation level",
        json_schema_extra={"example": "platinum"},
    )
    rating: float = Field(
        ...,
        description="Seller rating (0-5)",
        ge=0,
        le=5,
        json_schema_extra={"example": 4.9},
    )


class Shipping(BaseModel):
    """Shipping information model."""

    free: bool = Field(
        ..., description="Whether shipping is free", json_schema_extra={"example": True}
    )
    estimated_delivery: str = Field(
        ...,
        description="Estimated delivery text",
        json_schema_extra={"example": "Llega gratis mañana"},
    )
    full: bool = Field(
        ...,
        description="Full shipping option available",
        json_schema_extra={"example": True},
    )


class Characteristic(BaseModel):
    """Product characteristic model."""

    label: str = Field(
        ...,
        description="Characteristic label",
        json_schema_extra={"example": "Marca"},
    )
    value: str = Field(
        ...,
        description="Characteristic value",
        json_schema_extra={"example": "Samsung"},
    )


class Product(BaseModel):
    """
    Product model representing a product in the MercadoLibre catalog.

    This model contains all the essential information about a product including
    its pricing, condition, shipping options, seller details, and more.
    """

    # Required fields
    id: str = Field(
        ...,
        description="Unique identifier for the product",
        json_schema_extra={"example": "MLA123456789"},
    )
    title: str = Field(
        ...,
        description="Product title/name",
        json_schema_extra={
            "example": "Samsung Galaxy A55 5G Dual SIM 256 GB azul oscuro 8 GB RAM"
        },
    )
    price: int = Field(
        ...,
        description="Current price in cents/units",
        ge=0,
        json_schema_extra={"example": 439000},
    )
    currency: str = Field(
        ...,
        description="Currency code in ISO 4217 format",
        min_length=3,
        max_length=3,
        json_schema_extra={"example": "ARS"},
    )
    condition: Literal["new", "used"] = Field(
        ..., description="Product condition", json_schema_extra={"example": "new"}
    )
    stock: int = Field(
        ...,
        description="Available stock quantity",
        ge=0,
        json_schema_extra={"example": 50},
    )
    images: List[HttpUrl] = Field(
        ...,
        description="Array of product image URLs",
        json_schema_extra={
            "example": [
                "https://example.com/image1.jpg",
                "https://example.com/image2.jpg",
            ]
        },
    )
    seller: Seller = Field(..., description="Seller information")
    shipping: Shipping = Field(..., description="Shipping information")
    description: str = Field(
        ...,
        description="Detailed product description",
        json_schema_extra={
            "example": "El Samsung Galaxy A55 5G combina un diseño elegante..."
        },
    )
    features: List[str] = Field(
        ...,
        description="Product features/bullet points",
        json_schema_extra={
            "example": [
                "Memoria RAM: 8 GB.",
                "Dispositivo desbloqueado...",
                "Compatible con redes 5G.",
            ]
        },
    )

    # Optional fields
    original_price: Optional[int] = Field(
        None,
        description="Original price for discount display",
        json_schema_extra={"example": 599990},
    )
    discount: Optional[int] = Field(
        None,
        description="Discount percentage",
        ge=0,
        le=100,
        json_schema_extra={"example": 27},
    )
    color: Optional[str] = Field(
        None, description="Current color", json_schema_extra={"example": "Azul oscuro"}
    )
    color_options: Optional[List[str]] = Field(
        None,
        description="Available color options (hex codes)",
        json_schema_extra={"example": ["#1a1a2e", "#d1d5db", "#581c87"]},
    )
    sold_quantity: Optional[int] = Field(
        None,
        description="Number of units sold",
        ge=0,
        json_schema_extra={"example": 500},
    )
    available_quantity: Optional[int] = Field(
        None,
        description="Available quantity for purchase",
        ge=0,
        json_schema_extra={"example": 50},
    )
    rating: Optional[float] = Field(
        None,
        description="Product rating (0-5)",
        ge=0,
        le=5,
        json_schema_extra={"example": 4.7},
    )
    review_count: Optional[int] = Field(
        None, description="Number of reviews", ge=0, json_schema_extra={"example": 210}
    )
    category: Optional[str] = Field(
        None,
        description="Product category",
        json_schema_extra={"example": "Celulares y Smartphones"},
    )
    category_rank: Optional[int] = Field(
        None,
        description="Ranking position in category",
        ge=1,
        json_schema_extra={"example": 15},
    )
    is_bestseller: Optional[bool] = Field(
        None,
        description="Whether product is a bestseller",
        json_schema_extra={"example": True},
    )
    characteristics: Optional[List[Characteristic]] = Field(
        None,
        description="Product characteristics/specifications",
        json_schema_extra={
            "example": [
                {"label": "Marca", "value": "Samsung"},
                {"label": "Modelo", "value": "Galaxy A55"},
            ]
        },
    )


class ProductResponse(BaseModel):
    """Response model for a single product request."""

    id: str
    title: str
    price: int
    original_price: Optional[int]
    discount: Optional[int]
    currency: str
    condition: Literal["new", "used"]
    sold_quantity: Optional[int]
    stock: int
    available_quantity: Optional[int]
    rating: Optional[float]
    review_count: Optional[int]
    images: List[str]
    color: Optional[str]
    color_options: Optional[List[str]]
    seller: dict
    shipping: dict
    description: str
    features: List[str]
    category: Optional[str]
    category_rank: Optional[int]
    is_bestseller: Optional[bool]
    characteristics: Optional[List[dict]]


class ErrorDetail(BaseModel):
    """Error detail model."""

    code: str = Field(
        ...,
        description="Error code",
        json_schema_extra={"example": "PRODUCT_NOT_FOUND"},
    )
    message: str = Field(
        ...,
        description="Error message",
        json_schema_extra={"example": "El producto no existe o fue eliminado"},
    )


class ErrorResponse(BaseModel):
    """Error response model."""

    error: ErrorDetail


class HealthResponse(BaseModel):
    """Health check response model."""

    status: str = Field(
        ...,
        description="Service health status",
        json_schema_extra={"example": "healthy"},
    )
    message: str = Field(
        ...,
        description="Status message",
        json_schema_extra={"example": "Service is running normally"},
    )
