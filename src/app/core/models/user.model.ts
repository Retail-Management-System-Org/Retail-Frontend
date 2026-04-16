export interface User {
  userId: number;
  fullName: string;
  email: string;
  phoneNumber?: string;
  address?: string;
  roleId: number;
  isActive: boolean;
  createdAt: string;
}
export interface LoginRequest { email: string; password: string; }
export interface RegisterRequest { fullName: string; email: string; password: string; phoneNumber?: string; }
export interface LoginResponse { token: string; user: User; }