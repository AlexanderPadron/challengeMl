import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ProductInfo } from './ProductInfo';
import type { Product } from '@/hooks/products/types';

const mockProduct: Product = {
  id: 'MLA123',
  title: 'Test Product Title',
  price: 100000,
  originalPrice: 120000,
  discount: 17,
  currency: 'ARS',
  condition: 'new',
  soldQuantity: 50,
  stock: 10,
  availableQuantity: 10,
  rating: 4.5,
  reviewCount: 100,
  images: ['https://example.com/image.jpg'],
  color: 'Black',
  colorOptions: ['#000000', '#FFFFFF'],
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
    estimatedDelivery: 'Llega gratis mañana',
    full: true,
  },
  description: 'Test description',
  features: ['Feature 1', 'Feature 2'],
  category: 'Test Category',
  categoryRank: 1,
  isBestseller: true,
};

describe('ProductInfo', () => {
  it('should render product title', () => {
    render(<ProductInfo product={mockProduct} />);
    
    expect(screen.getByText('Test Product Title')).toBeInTheDocument();
  });

  it('should render product price', () => {
    render(<ProductInfo product={mockProduct} />);
    
    expect(screen.getByText('$ 100.000')).toBeInTheDocument();
  });

  it('should render original price with discount', () => {
    render(<ProductInfo product={mockProduct} />);
    
    expect(screen.getByText('$ 120.000')).toBeInTheDocument();
    expect(screen.getByText('17% OFF')).toBeInTheDocument();
  });

  it('should render seller information', () => {
    render(<ProductInfo product={mockProduct} />);
    
    expect(screen.getByText(/Test Seller/)).toBeInTheDocument();
  });

  it('should render rating', () => {
    render(<ProductInfo product={mockProduct} />);
    
    expect(screen.getByText('4.5')).toBeInTheDocument();
    expect(screen.getByText('(100)')).toBeInTheDocument();
  });

  it('should render condition as Nuevo', () => {
    render(<ProductInfo product={mockProduct} />);
    
    expect(screen.getByText(/Nuevo/)).toBeInTheDocument();
  });

  it('should render bestseller badge', () => {
    render(<ProductInfo product={mockProduct} />);
    
    expect(screen.getByText('MÁS VENDIDO')).toBeInTheDocument();
  });

  it('should render product features', () => {
    render(<ProductInfo product={mockProduct} />);
    
    expect(screen.getByText('Feature 1')).toBeInTheDocument();
    expect(screen.getByText('Feature 2')).toBeInTheDocument();
  });

  it('should render condition as Nuevo', () => {
    render(<ProductInfo product={mockProduct} />);
    
    expect(screen.getByText(/Nuevo/)).toBeInTheDocument();
  });
});
