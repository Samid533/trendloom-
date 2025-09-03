
export enum Category {
  Clothware = 'Clothware',
  Footware = 'Footware',
}

export enum SubCategory {
  Men = 'Men',
  Women = 'Women',
  Kids = 'Kids',
}

export interface Product {
  id: number;
  name: string;
  category: Category;
  subCategory: SubCategory;
  price: number;
  discount?: number; // Discount percentage
  imageUrl: string;
  isNewArrival: boolean;
}
