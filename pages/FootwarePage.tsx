
import React, { useCallback } from 'react';
import ProductGridPage from './ProductGridPage';
import { dataService } from '../services/mockData';
import { Category } from '../types';

const FootwarePage: React.FC = () => {
    const fetchFootware = useCallback(() => dataService.getProductsByCategory(Category.Footware), []);

    return <ProductGridPage title="Footware" fetchProducts={fetchFootware} showFilters={true} />;
};

export default FootwarePage;
