"""
Repository layer for data access.
Handles JSON file operations for product storage and retrieval.
"""

import json
import logging
from pathlib import Path
from typing import List, Optional

from app.models import Product

logger = logging.getLogger(__name__)


class ProductRepository:
    """
    Repository class for managing products stored in a JSON file.

    This class provides an abstraction layer over the JSON file storage,
    handling file operations, data loading, and search functionality.
    """

    def __init__(self, file_path: Optional[str] = None):
        """
        Initialize the repository with a file path.

        Args:
            file_path: Path to the JSON file. If None, uses default path.
        """
        if file_path is None:
            # Default path relative to this file
            current_dir = Path(__file__).parent.parent
            file_path = str(current_dir / "data" / "items.json")

        self.file_path = Path(file_path)
        self._products: List[Product] = []
        self._load_data()

    def _load_data(self) -> None:
        """
        Load products from the JSON file.

        Handles FileNotFoundError and JSON decode errors gracefully.
        """
        try:
            if not self.file_path.exists():
                logger.warning(f"Data file not found at {self.file_path}")
                self._products = []
                return

            with open(self.file_path, "r", encoding="utf-8") as f:
                data = json.load(f)

            if not isinstance(data, list):
                logger.error("Invalid data format: expected a list")
                self._products = []
                return

            self._products = [Product(**product_data) for product_data in data]
            logger.info(f"Loaded {len(self._products)} products from {self.file_path}")

        except FileNotFoundError:
            logger.error(f"Data file not found: {self.file_path}")
            self._products = []
        except json.JSONDecodeError as e:
            logger.error(f"Invalid JSON format in data file: {e}")
            self._products = []
        except Exception as e:
            logger.error(f"Unexpected error loading data: {e}")
            self._products = []

    def get_by_id(self, product_id: str) -> Optional[Product]:
        """
        Retrieve a product by its ID.

        Args:
            product_id: The unique identifier of the product.

        Returns:
            The Product if found, None otherwise.
        """
        for product in self._products:
            if product.id == product_id:
                return product
        return None

    def search(self, query: str) -> List[Product]:
        """
        Search products by title (case-insensitive).

        Args:
            query: Search string to match against product titles.

        Returns:
            List of products matching the query.
        """
        if not query:
            return self._products

        query_lower = query.lower()
        return [
            product
            for product in self._products
            if query_lower in product.title.lower()
        ]

    def get_all(self) -> List[Product]:
        """
        Get all products.

        Returns:
            List of all products in the repository.
        """
        return self._products.copy()
