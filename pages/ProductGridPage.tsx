
import React, { useState, useEffect } from 'react';
import type { Product } from '../types';
import { SubCategory } from '../types';
import ProductCard from '../components/ProductCard';

interface ProductGridPageProps {
  title: string;
  fetchProducts: () => Promise<Product[]>;
  showFilters?: boolean;
}

const ProductGridPage: React.FC<ProductGridPageProps> = ({ title, fetchProducts, showFilters = false }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [activeFilter, setActiveFilter] = useState<SubCategory | 'All'>('All');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      setIsLoading(true);
      const fetchedProducts = await fetchProducts();
      setProducts(fetchedProducts);
      setFilteredProducts(fetchedProducts);
      setIsLoading(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    loadProducts();
  }, [fetchProducts]);

  const handleFilter = (filter: SubCategory | 'All') => {
    setActiveFilter(filter);
    if (filter === 'All') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(p => p.subCategory === filter));
    }
  };

  const FilterPill: React.FC<{ filter: SubCategory | 'All' }> = ({ filter }) => {
    const isActive = activeFilter === filter;
    return (
      <button
        onClick={() => handleFilter(filter)}
        className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
          isActive ? 'bg-primary text-secondary' : 'bg-white text-gray-700 hover:bg-gray-200'
        }`}
      >
        {filter}
      </button>
    );
  };
  
  if (isLoading) {
    return <div className="text-center py-20">Loading products...</div>;
  }

  return (
    <div>
      <h1 className="text-4xl font-bold text-center text-primary mb-4">{title}</h1>
      <p className="text-center text-gray-600 mb-8">Explore our curated collection.</p>
      
      {showFilters && (
        <div className="flex justify-center items-center gap-2 mb-8">
            <FilterPill filter="All" />
            <FilterPill filter={SubCategory.Men} />
            <FilterPill filter={SubCategory.Women} />
            <FilterPill filter={SubCategory.Kids} />
        </div>
      )}

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-gray-500">
            <p>No products found for this selection.</p>
        </div>
      )}
    </div>
  );
};

export default ProductGridPage;
