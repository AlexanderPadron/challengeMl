"""
Unit tests for the ProductRepository class.
"""

import json
import os
import tempfile
from pathlib import Path

import pytest

from app.models import Product, Seller, Shipping
from app.repository import ProductRepository
from pydantic import HttpUrl


class TestProductRepository:
    """Test cases for ProductRepository."""

    def test_load_data_from_file(self, temp_products_file):
        """Test that repository loads data from JSON file."""
        repo = ProductRepository(file_path=temp_products_file)

        assert len(repo.get_all()) == 2
        assert repo.get_by_id("MLA123456789") is not None
        assert repo.get_by_id("MLA987654321") is not None

    def test_get_by_id_existing_product(self, repository):
        """Test retrieving an existing product by ID."""
        product = repository.get_by_id("MLA123456789")

        assert product is not None
        assert product.id == "MLA123456789"
        assert (
            product.title
            == "Samsung Galaxy A55 5G Dual SIM 256 GB azul oscuro 8 GB RAM"
        )
        assert product.price == 439000
        assert product.currency == "ARS"
        assert isinstance(product.seller, Seller)
        assert isinstance(product.shipping, Shipping)

    def test_get_by_id_nonexistent_product(self, repository):
        """Test retrieving a non-existent product returns None."""
        product = repository.get_by_id("MLA999999999")

        assert product is None

    def test_search_with_matching_query(self, repository):
        """Test search returns matching products."""
        results = repository.search("Samsung")

        assert len(results) == 1
        assert results[0].id == "MLA123456789"

    def test_search_with_multiple_matches(self, temp_products_file):
        """Test search returns multiple matching products."""
        # Add another Samsung product
        with open(temp_products_file, "r") as f:
            data = json.load(f)

        data.append(
            {
                "id": "MLA111111111",
                "title": "Samsung Galaxy A54 128gb",
                "price": 299999,
                "currency": "ARS",
                "condition": "new",
                "stock": 100,
                "images": ["https://example.com/image.jpg"],
                "seller": {
                    "id": "SELL999",
                    "name": "Test Seller",
                    "is_official": False,
                    "logo": "https://example.com/logo.jpg",
                    "sales": "+100",
                    "followers": "+50",
                    "products": "+10",
                    "reputation": "gold",
                    "rating": 4.5,
                },
                "shipping": {
                    "free": True,
                    "estimated_delivery": "Mañana",
                    "full": False,
                },
                "description": "Test product",
                "features": ["Feature 1"],
            }
        )

        with open(temp_products_file, "w") as f:
            json.dump(data, f)

        repo = ProductRepository(file_path=temp_products_file)
        results = repo.search("Samsung")

        assert len(results) == 2

    def test_search_case_insensitive(self, repository):
        """Test search is case insensitive."""
        results_lower = repository.search("samsung")
        results_upper = repository.search("SAMSUNG")
        results_mixed = repository.search("SaMsUnG")

        assert len(results_lower) == len(results_upper) == len(results_mixed) == 1

    def test_search_empty_query_returns_all(self, repository):
        """Test search with empty query returns all products."""
        results = repository.search("")

        assert len(results) == 2

    def test_search_no_matches(self, repository):
        """Test search with no matches returns empty list."""
        results = repository.search("NonExistentProduct")

        assert len(results) == 0

    def test_get_all_returns_copy(self, repository):
        """Test get_all returns a copy of the products list."""
        all_products = repository.get_all()
        all_products.append("test")  # Modify the returned list

        # Original should not be affected
        assert len(repository.get_all()) == 2

    def test_file_not_found(self):
        """Test repository handles missing file gracefully."""
        repo = ProductRepository(file_path="/nonexistent/path/products.json")

        assert len(repo.get_all()) == 0
        assert repo.get_by_id("any-id") is None

    def test_invalid_json_format(self):
        """Test repository handles invalid JSON gracefully."""
        with tempfile.NamedTemporaryFile(mode="w", suffix=".json", delete=False) as f:
            f.write("invalid json content")
            temp_path = f.name

        try:
            repo = ProductRepository(file_path=temp_path)
            assert len(repo.get_all()) == 0
        finally:
            os.unlink(temp_path)

    def test_non_list_json(self):
        """Test repository handles JSON that is not a list."""
        with tempfile.NamedTemporaryFile(mode="w", suffix=".json", delete=False) as f:
            json.dump({"key": "value"}, f)
            temp_path = f.name

        try:
            repo = ProductRepository(file_path=temp_path)
            assert len(repo.get_all()) == 0
        finally:
            os.unlink(temp_path)

    def test_default_file_path(self):
        """Test repository uses default file path when none provided."""
        repo = ProductRepository()

        # Should load from data/items.json
        assert len(repo.get_all()) == 5  # 5 products in the default file
        assert repo.get_by_id("MLA123456789") is not None

    def test_product_model_creation(self):
        """Test that Product model is created correctly from dict."""
        product_data = {
            "id": "MLATEST12345",
            "title": "Test Product",
            "price": 99900,
            "currency": "USD",
            "condition": "new",
            "stock": 50,
            "images": ["https://example.com/image.jpg"],
            "seller": {
                "id": "SELLTEST",
                "name": "Test Seller",
                "is_official": True,
                "logo": "https://example.com/logo.jpg",
                "sales": "+1000",
                "followers": "+500",
                "products": "+100",
                "reputation": "platinum",
                "rating": 4.9,
            },
            "shipping": {"free": True, "estimated_delivery": "Tomorrow", "full": True},
            "description": "Test description",
            "features": ["Feature 1", "Feature 2"],
        }

        product = Product(**product_data)

        assert product.id == "MLATEST12345"
        assert product.title == "Test Product"
        assert product.price == 99900
        assert product.currency == "USD"
        assert product.condition == "new"
        assert product.stock == 50
        assert isinstance(product.seller, Seller)
        assert product.seller.name == "Test Seller"
        assert isinstance(product.shipping, Shipping)
        assert product.shipping.free is True


class TestSellerModel:
    """Test cases for Seller model."""

    def test_seller_creation(self):
        """Test Seller model creation."""
        seller = Seller(
            id="SELL123",
            name="Test Seller",
            is_official=True,
            logo=HttpUrl("https://example.com/logo.jpg"),
            sales="+1000",
            followers="+500",
            products="+100",
            reputation="gold",
            rating=4.5,
        )

        assert seller.id == "SELL123"
        assert seller.name == "Test Seller"
        assert seller.is_official is True
        assert seller.rating == 4.5

    def test_seller_rating_validation(self):
        """Test Seller rating validation."""
        # Valid ratings
        Seller(
            id="SELL1",
            name="Test",
            is_official=True,
            logo=HttpUrl("https://example.com/logo.jpg"),
            sales="+100",
            followers="+50",
            products="+10",
            reputation="platinum",
            rating=0,
        )
        Seller(
            id="SELL2",
            name="Test",
            is_official=True,
            logo=HttpUrl("https://example.com/logo.jpg"),
            sales="+100",
            followers="+50",
            products="+10",
            reputation="platinum",
            rating=5,
        )

        # Invalid rating should raise error
        with pytest.raises(ValueError):
            Seller(
                id="SELL3",
                name="Test",
                is_official=True,
                logo=HttpUrl("https://example.com/logo.jpg"),
                sales="+100",
                followers="+50",
                products="+10",
                reputation="platinum",
                rating=5.1,
            )


class TestShippingModel:
    """Test cases for Shipping model."""

    def test_shipping_creation(self):
        """Test Shipping model creation."""
        shipping = Shipping(free=True, estimated_delivery="Llega mañana", full=True)

        assert shipping.free is True
        assert shipping.estimated_delivery == "Llega mañana"
        assert shipping.full is True
