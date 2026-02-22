import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: (id: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <div className="card-premium group hover:shadow-lg transition-shadow">
      <div className="aspect-square bg-gray-100 rounded-xl mb-4 overflow-hidden">
        {product.imageUrl ? (
          <img 
            src={product.imageUrl} 
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            Sem imagem
          </div>
        )}
      </div>
      
      <div className="mb-2">
        <span className="text-xs font-medium text-brand bg-brand/10 px-2 py-1 rounded-full">
          {product.category}
        </span>
      </div>
      
      <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
        {product.description}
      </p>
      
      <div className="flex items-center justify-between">
        <span className="text-xl font-bold text-scientific">
          R$ {product.price.toFixed(2)}
        </span>
        
        <a
          href={product.affiliateUrl || '#'}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            e.preventDefault();
            onClick(product.id);
            if (product.affiliateUrl) {
              window.open(product.affiliateUrl, '_blank');
            }
          }}
          className="bg-brand text-white px-4 py-2 rounded-xl hover:opacity-90 transition-opacity"
        >
          Comprar
        </a>
      </div>
    </div>
  );
};

export default ProductCard;