"""
Integration tests using pytest-bdd for BDD scenarios.
Tests the API endpoints with Gherkin-style feature files.
"""

import pytest
from pytest_bdd import given, when, then, scenarios, parsers

# Load scenarios from feature file
scenarios("features/item.feature")


# Fixtures
@pytest.fixture
def response():
    """Store the API response."""
    return {}


# Given steps
@given("the API is running")
def api_is_running(client):
    """Verify the API is running."""
    pass  # The client fixture already ensures the app is set up


@given(parsers.parse('a product with id "{product_id}" exists in the system'))
def product_exists(product_id, client):
    """Verify a product exists in the system."""
    # The products are loaded from data/items.json
    pass


@given(parsers.parse('a product with id "{product_id}" does not exist in the system'))
def product_does_not_exist(product_id):
    """Verify a product does not exist in the system."""
    pass  # This product ID is not in our test data


# When steps
@when(parsers.parse('I send a GET request to "{endpoint}"'))
def send_get_request(client, endpoint, response):
    """Send a GET request to the specified endpoint."""
    response["data"] = client.get(endpoint)


# Then steps
@then(parsers.parse("the response status code should be {status_code:d}"))
def check_status_code(response, status_code):
    """Verify the response status code."""
    assert response["data"].status_code == status_code


@then("the response should contain the product details")
def check_product_details(response):
    """Verify the response contains product details."""
    data = response["data"].json()
    # Check all required fields are present
    assert "id" in data
    assert "title" in data
    assert "price" in data
    assert "currency" in data
    assert "condition" in data
    assert "stock" in data
    assert "images" in data
    assert "seller" in data
    assert "shipping" in data
    assert "description" in data
    assert "features" in data


@then(parsers.parse('the response should include the product id "{product_id}"'))
def check_product_id(response, product_id):
    """Verify the response includes the correct product ID."""
    data = response["data"].json()
    assert data["id"] == product_id


@then("the response should include the product title")
def check_product_title(response):
    """Verify the response includes the product title."""
    data = response["data"].json()
    assert "title" in data
    assert len(data["title"]) > 0


@then("the response should include the product price")
def check_product_price(response):
    """Verify the response includes the product price."""
    data = response["data"].json()
    assert "price" in data
    assert isinstance(data["price"], int)
    assert "currency" in data


@then("the response should contain an error message indicating product not found")
def check_error_message(response):
    """Verify the response contains an appropriate error message."""
    data = response["data"].json()
    assert "error" in data
    assert "code" in data["error"]
    assert "message" in data["error"]
    assert data["error"]["code"] == "PRODUCT_NOT_FOUND"


@then("the response should indicate the service is healthy")
def check_health_status(response):
    """Verify the health check response indicates a healthy service."""
    data = response["data"].json()
    assert data["status"] == "healthy"
    assert "message" in data
