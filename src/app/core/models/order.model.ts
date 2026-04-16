export interface Order {
  orderId: number;
  userId: number;
  orderDate: string;
  totalAmount: number;
  discountAmount: number;
  finalAmount: number;
  status: string;
  deliveryAddress: string;
  couponId?: number;
  orderItems: OrderItem[];
}
export interface OrderItem {
  orderItemId: number;
  orderId: number;
  productId: number;
  quantity: number;
  unitPrice: number;
  subTotal: number;
}