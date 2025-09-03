
import { Product, Category, SubCategory } from '../types';

const products: Product[] = [
  // Clothware - Men
  { id: 1, name: "Men's Classic Tee", category: Category.Clothware, subCategory: SubCategory.Men, price: 25.00, imageUrl: 'https://picsum.photos/id/10/400/500', isNewArrival: true },
  { id: 2, name: "Men's Denim Jacket", category: Category.Clothware, subCategory: SubCategory.Men, price: 80.00, discount: 15, imageUrl: 'https://picsum.photos/id/11/400/500', isNewArrival: false },
  { id: 3, name: "Men's Chino Pants", category: Category.Clothware, subCategory: SubCategory.Men, price: 55.00, imageUrl: 'https://picsum.photos/id/12/400/500', isNewArrival: false },
  
  // Clothware - Women
  { id: 4, name: "Women's Floral Dress", category: Category.Clothware, subCategory: SubCategory.Women, price: 70.00, imageUrl: 'https://picsum.photos/id/20/400/500', isNewArrival: true },
  { id: 5, name: "Women's High-Waist Jeans", category: Category.Clothware, subCategory: SubCategory.Women, price: 65.00, discount: 20, imageUrl: 'https://picsum.photos/id/21/400/500', isNewArrival: false },
  { id: 6, name: "Women's Knit Sweater", category: Category.Clothware, subCategory: SubCategory.Women, price: 60.00, imageUrl: 'https://picsum.photos/id/22/400/500', isNewArrival: false },

  // Clothware - Kids
  { id: 7, name: "Kids' Graphic T-Shirt", category: Category.Clothware, subCategory: SubCategory.Kids, price: 15.00, imageUrl: 'https://picsum.photos/id/30/400/500', isNewArrival: true },
  { id: 8, name: "Kids' Hooded Sweatshirt", category: Category.Clothware, subCategory: SubCategory.Kids, price: 35.00, discount: 10, imageUrl: 'https://picsum.photos/id/31/400/500', isNewArrival: false },
  
  // Footware - Men
  { id: 9, name: "Men's Leather Boots", category: Category.Footware, subCategory: SubCategory.Men, price: 120.00, imageUrl: 'https://picsum.photos/id/40/400/500', isNewArrival: true },
  { id: 10, name: "Men's Casual Sneakers", category: Category.Footware, subCategory: SubCategory.Men, price: 75.00, discount: 25, imageUrl: 'https://picsum.photos/id/41/400/500', isNewArrival: false },

  // Footware - Women
  { id: 11, name: "Women's Heeled Sandals", category: Category.Footware, subCategory: SubCategory.Women, price: 85.00, imageUrl: 'https://picsum.photos/id/50/400/500', isNewArrival: true },
  { id: 12, name: "Women's Running Shoes", category: Category.Footware, subCategory: SubCategory.Women, price: 95.00, discount: 10, imageUrl: 'https://picsum.photos/id/51/400/500', isNewArrival: false },
  
  // Footware - Kids
  { id: 13, name: "Kids' Light-Up Sneakers", category: Category.Footware, subCategory: SubCategory.Kids, price: 45.00, imageUrl: 'https://picsum.photos/id/60/400/500', isNewArrival: false },
  { id: 14, name: "Kids' Winter Boots", category: Category.Footware, subCategory: SubCategory.Kids, price: 50.00, discount: 30, imageUrl: 'https://picsum.photos/id/61/400/500', isNewArrival: true },
  { id: 15, name: "Women's Cozy Cardigan", category: Category.Clothware, subCategory: SubCategory.Women, price: 75.00, discount: 10, imageUrl: 'https://picsum.photos/id/23/400/500', isNewArrival: true },
  { id: 16, name: "Men's Plaid Flannel", category: Category.Clothware, subCategory: SubCategory.Men, price: 45.00, imageUrl: 'https://picsum.photos/id/13/400/500', isNewArrival: true },
];

export const dataService = {
  getProducts: async (): Promise<Product[]> => {
    // Simulate network delay
    return new Promise(resolve => setTimeout(() => resolve(products), 500));
  },
  getProductsByCategory: async (category: Category): Promise<Product[]> => {
    return new Promise(resolve => 
      setTimeout(() => resolve(products.filter(p => p.category === category)), 500)
    );
  },
  getNewArrivals: async (): Promise<Product[]> => {
    return new Promise(resolve => 
      setTimeout(() => resolve(products.filter(p => p.isNewArrival)), 500)
    );
  },
  getDiscountedProducts: async (): Promise<Product[]> => {
    return new Promise(resolve => 
      setTimeout(() => resolve(products.filter(p => p.discount && p.discount > 0)), 500)
    );
  },
};
