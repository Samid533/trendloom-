
import React, { useCallback } from 'react';
import ProductGridPage from './ProductGridPage';
import { dataService } from '../services/mockData';
import { Category } from '../types';

const ClothwarePage: React.FC = () => {
    const fetchClothware = useCallback(() => dataService.getProductsByCategory(Category.Clothware), []);

    return <ProductGridPage title="Clothware" fetchProducts={fetchClothware} showFilters={true} />;
};

export default ClothwarePage;
