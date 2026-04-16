export interface Promotion {
  promotionId: number;
  title: string;
  description?: string;
  discountPercent: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
}
export interface CouponCode {
  couponId: number;
  code: string;
  discountPercent: number;
  maxUses: number;
  usedCount: number;
  expiryDate: string;
  isActive: boolean;
}
export interface LoyaltyPoints {
  loyaltyId: number;
  userId: number;
  totalPoints: number;
  updatedAt: string;
}