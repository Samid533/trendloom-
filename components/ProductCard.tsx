
import React from 'react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const discountedPrice = product.discount
    ? product.price * (1 - product.discount / 100)
    : product.price;

  return (
    <div className="group relative bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden xl:aspect-w-7 xl:aspect-h-8">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:opacity-75 transition-opacity duration-300"
        />
      </div>
      {(product.discount || product.isNewArrival) && (
        <div className="absolute top-3 left-3 flex flex-col gap-2">
           {product.discount && (
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              {product.discount}% OFF
            </span>
          )}
          {product.isNewArrival && (
             <span className="bg-accent text-white text-xs font-bold px-2 py-1 rounded-full">
              NEW
            </span>
          )}
        </div>
      )}
      <div className="p-4">
        <h3 className="text-sm text-gray-700">{product.name}</h3>
        <div className="mt-1 flex items-baseline justify-between">
          <p className="text-lg font-medium text-primary">
            ${discountedPrice.toFixed(2)}
          </p>
          {product.discount && (
            <p className="text-sm text-gray-500 line-through">
              ${product.price.toFixed(2)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
