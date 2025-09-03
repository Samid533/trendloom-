
import React, { useCallback } from 'react';
import ProductGridPage from './ProductGridPage';
import { dataService } from '../services/mockData';

const DiscountsPage: React.FC = () => {
    const fetchDiscounted = useCallback(() => dataService.getDiscountedProducts(), []);

    return <ProductGridPage title="Current Discounts" fetchProducts={fetchDiscounted} showFilters={true} />;
};

export default DiscountsPage;
