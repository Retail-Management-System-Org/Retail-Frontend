export interface Cart {
  cartId: number;
  userId: number;
  cartItems: CartItem[];
  updatedAt: string;
}
export interface CartItem {
  cartItemId: number;
  cartId: number;
  productId: number;
  quantity: number;
  unitPrice: number;
  product?: import('./product.model').Product;
}