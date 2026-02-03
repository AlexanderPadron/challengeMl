"""
Pytest configuration and fixtures for testing.
"""

import json
import os
import tempfile
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from app.main import app
from app.repository import ProductRepository


@pytest.fixture
def client():
    """
    Create a test client for the FastAPI application.

    Returns:
        TestClient: Configured test client
    """
    return TestClient(app)


@pytest.fixture
def sample_products():
    """
    Sample products data for testing.

    Returns:
        list: List of sample product dictionaries
    """
    return [
        {
            "id": "MLA123456789",
            "title": "Samsung Galaxy A55 5G Dual SIM 256 GB azul oscuro 8 GB RAM",
            "price": 439000,
            "original_price": 599990,
            "discount": 27,
            "currency": "ARS",
            "condition": "new",
            "sold_quantity": 500,
            "stock": 50,
            "available_quantity": 50,
            "rating": 4.7,
            "review_count": 210,
            "images": [
                "https://example.com/image1.jpg",
                "https://example.com/image2.jpg",
            ],
            "color": "Azul oscuro",
            "color_options": ["#1a1a2e", "#d1d5db", "#581c87"],
            "seller": {
                "id": "SELL123",
                "name": "Samsung",
                "is_official": True,
                "logo": "https://example.com/samsung-logo.jpg",
                "sales": "+500mil",
                "followers": "+5mil",
                "products": "+1000",
                "reputation": "platinum",
                "rating": 4.9,
            },
            "shipping": {
                "free": True,
                "estimated_delivery": "Llega gratis mañana",
                "full": True,
            },
            "description": "El Samsung Galaxy A55 5G combina un diseño elegante...",
            "features": [
                "Memoria RAM: 8 GB.",
                "Dispositivo desbloqueado...",
                "Compatible con redes 5G.",
            ],
            "category": "Celulares y Smartphones",
            "category_rank": 15,
            "is_bestseller": True,
        },
        {
            "id": "MLA987654321",
            "title": "Sony WH-1000XM5 Auriculares Inalámbricos",
            "price": 459999,
            "currency": "ARS",
            "condition": "new",
            "stock": 30,
            "images": ["https://example.com/sony1.jpg"],
            "seller": {
                "id": "SELL456",
                "name": "Sony Store",
                "is_official": True,
                "logo": "https://example.com/sony-logo.jpg",
                "sales": "+200mil",
                "followers": "+10mil",
                "products": "+500",
                "reputation": "platinum",
                "rating": 4.8,
            },
            "shipping": {
                "free": True,
                "estimated_delivery": "Llega gratis en 48hs",
                "full": True,
            },
            "description": "Auriculares con cancelación de ruido...",
            "features": ["Cancelación de ruido", "30 horas de batería"],
        },
    ]


@pytest.fixture
def temp_products_file(sample_products):
    """
    Create a temporary JSON file with sample products.

    Returns:
        str: Path to the temporary file
    """
    with tempfile.NamedTemporaryFile(mode="w", suffix=".json", delete=False) as f:
        json.dump(sample_products, f)
        temp_path = f.name

    yield temp_path

    # Cleanup
    os.unlink(temp_path)


@pytest.fixture
def repository(temp_products_file):
    """
    Create a ProductRepository instance with test data.

    Returns:
        ProductRepository: Repository loaded with test data
    """
    return ProductRepository(file_path=temp_products_file)


@pytest.fixture
def empty_repository():
    """
    Create a ProductRepository instance with no data.

    Returns:
        ProductRepository: Repository with empty data
    """
    with tempfile.NamedTemporaryFile(mode="w", suffix=".json", delete=False) as f:
        json.dump([], f)
        temp_path = f.name

    repo = ProductRepository(file_path=temp_path)

    yield repo

    # Cleanup
    os.unlink(temp_path)
