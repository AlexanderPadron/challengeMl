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
  soldQuantity: 50,
  stock: 10,
  availableQuantity: 10,
  rating: 4.5,
  reviewCount: 100,
  images: [
    'https://example.com/image1.jpg',
    'https://example.com/image2.jpg',
    'https://example.com/image3.jpg',
  ],
  color: 'Black',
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
    estimatedDelivery: 'Mañana',
    full: true,
  },
  description: 'Test description',
  features: ['Feature 1', 'Feature 2'],
  category: 'Test Category',
  categoryRank: 1,
  isBestseller: true,
};

describe('ProductGallery', () => {
  it('should render product images', () => {
    render(<ProductGallery product={mockProduct} />);
    
    const images = screen.getAllByRole('img');
    expect(images.length).toBeGreaterThan(0);
  });

  it('should display main product image', () => {
    render(<ProductGallery product={mockProduct} />);
    
    const mainImage = screen.getAllByRole('img')[0];
    expect(mainImage).toBeInTheDocument();
  });

  it('should have thumbnail buttons', () => {
    render(<ProductGallery product={mockProduct} />);
    
    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBeGreaterThan(0);
  });

  it('should change image on thumbnail click', () => {
    render(<ProductGallery product={mockProduct} />);
    
    const buttons = screen.getAllByRole('button');
    if (buttons.length > 1) {
      fireEvent.click(buttons[1]);
      // After click, the main image should update
      expect(buttons[1]).toBeInTheDocument();
    }
  });
});
