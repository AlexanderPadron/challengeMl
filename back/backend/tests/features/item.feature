Feature: Product API Endpoints
  As a client of the MercadoLibre Products API
  I want to retrieve product details
  So that I can display product information to users

  Background:
    Given the API is running

  Scenario: Get Product Details successfully
    Given a product with id "MLA123456789" exists in the system
    When I send a GET request to "/api/products/MLA123456789"
    Then the response status code should be 200
    And the response should contain the product details
    And the response should include the product id "MLA123456789"
    And the response should include the product title
    And the response should include the product price

  Scenario: Get Non-existent Product
    Given a product with id "MLA999999999" does not exist in the system
    When I send a GET request to "/api/products/MLA999999999"
    Then the response status code should be 404
    And the response should contain an error message indicating product not found

  Scenario: Health Check endpoint
    When I send a GET request to "/health"
    Then the response status code should be 200
    And the response should indicate the service is healthy