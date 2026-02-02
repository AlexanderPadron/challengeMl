import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useProduct } from './useProduct';

describe('useProduct', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    global.fetch = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should return loading state initially', () => {
    const { result } = renderHook(() => useProduct('MLA123456789'));
    
    expect(result.current.loading).toBe(true);
    expect(result.current.product).toBeNull();
    expect(result.current.error).toBeNull();
  });

  it('should fetch product successfully', async () => {
    const mockApiProduct = {
      id: 'MLA123456789',
      title: 'Test Product',
      price: 100000,
      currency: 'ARS',
      condition: 'new',
      stock: 10,
      images: ['https://example.com/image.jpg'],
      seller: {
        id: 'SELL123',
        name: 'Test Seller',
        is_official: true,
        logo: 'https://example.com/logo.jpg',
        sales: '+100',
        followers: '+50',
        products: '+10',
        reputation: 'gold',
        rating: 4.5,
      },
      shipping: {
        free: true,
        estimated_delivery: 'Mañana',
        full: true,
      },
      description: 'Test description',
      features: ['Feature 1'],
    };

    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockApiProduct,
    });

    const { result } = renderHook(() => useProduct('MLA123456789'));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.product).not.toBeNull();
    expect(result.current.product?.id).toBe('MLA123456789');
    expect(result.current.product?.title).toBe('Test Product');
    expect(result.current.error).toBeNull();
  });

  it('should handle 404 error', async () => {
    (global.fetch as any).mockResolvedValueOnce({
      ok: false,
      status: 404,
      statusText: 'Not Found',
    });

    const { result } = renderHook(() => useProduct('MLA999999999'));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).not.toBeNull();
    expect(result.current.product).toBeNull();
  });

  it('should handle network error', async () => {
    (global.fetch as any).mockRejectedValueOnce(new Error('Network error'));

    const { result } = renderHook(() => useProduct('MLA123456789'));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    // Should fallback to mock data for MLA123456789
    expect(result.current.product).not.toBeNull();
    expect(result.current.product?.id).toBe('MLA123456789');
  });

  it('should not fetch if id is undefined', () => {
    const { result } = renderHook(() => useProduct(undefined));
    
    expect(result.current.loading).toBe(false);
    expect(global.fetch).not.toHaveBeenCalled();
  });
});
