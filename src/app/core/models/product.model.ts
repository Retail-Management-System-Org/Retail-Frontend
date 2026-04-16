export interface Product {
  productId: number;
  productName: string;
  description?: string;
  price: number;
  stock: number;
  imageUrl?: string;
  categoryId: number;
  brandId: number;
  packagingId: number;
  isAvailable: boolean;
  category?: Category;
  brand?: Brand;
}
export interface Category { categoryId: number; categoryName: string; description?: string; imageUrl?: string; }
export interface Brand { brandId: number; brandName: string; logoUrl?: string; }