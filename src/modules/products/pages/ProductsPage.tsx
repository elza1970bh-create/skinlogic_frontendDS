import React from 'react';
import SeoHead from '../../../components/SeoHead';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../hooks/useProducts';
import LoadingSpinner from '../../../components/LoadingSpinner';
import { Search } from 'lucide-react';

const ProductsPage: React.FC = () => {
  const { products, isLoading, error, filter, updateFilter, handleProductClick } = useProducts();

  if (isLoading) {
    return <LoadingSpinner fullScreen text="Carregando produtos..." />;
  }

  return (
    <>
      <SeoHead 
        title="Produtos Recomendados | SkinLogic"
        description="Encontre os melhores produtos para sua pele, selecionados com base em ciência e recomendações dermatológicas."
      />

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-scientific mb-4">
          Produtos Recomendados
        </h1>
        
        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Buscar produtos..."
            value={filter.search || ''}
            onChange={(e) => updateFilter({ search: e.target.value })}
            className="input-field pl-10"
          />
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-xl">
          {error}
        </div>
      )}

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onClick={handleProductClick}
          />
        ))}
      </div>

      {products.length === 0 && !isLoading && (
        <div className="text-center py-12">
          <p className="text-gray-500">Nenhum produto encontrado.</p>
        </div>
      )}
    </>
  );
};

export default ProductsPage;