import { useState, useEffect, useCallback } from 'react';
import { ProductService } from '../services/productService';
import { Product, ProductFilter } from '../types';
import { useAnalytics } from '../../../hooks/useAnalytics';
import { handleApiError } from '../../../services/errorHandler';

export const useProducts = (initialFilter?: ProductFilter) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<ProductFilter>(initialFilter || {});
  const { trackEvent } = useAnalytics();

  const loadProducts = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const data = await ProductService.getProducts(filter);
      setProducts(data);
      await trackEvent('products_loaded', { 
        count: data.length,
        filter 
      });
    } catch (err) {
      const { message } = handleApiError(err);
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [filter, trackEvent]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const updateFilter = useCallback((newFilter: Partial<ProductFilter>) => {
    setFilter(prev => ({ ...prev, ...newFilter }));
  }, []);

  const handleProductClick = useCallback(async (productId: string) => {
    await trackEvent('product_click', { productId });
  }, [trackEvent]);

  return {
    products,
    isLoading,
    error,
    filter,
    updateFilter,
    handleProductClick,
    refresh: loadProducts
  };
};