// src/types/models.ts

// ORDER TYPES
export type PaymentMethod = "CreditCard" | "PayPal" | "ApplePay" | "GooglePay";
export type OrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface Contact {
  email: string;
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state?: string;
  zipcode: string;
  country: string;
  phoneNumber: string;
}

export interface Item {
  productId: string;
  title: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  contact: Contact;
  shippingAddress: ShippingAddress;
  paymentMethod: PaymentMethod;
  items: Item[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  status: OrderStatus;
  user: string;
  createdAt: string;
}

// USER TYPES
export interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  roles?: string[];
}

// PRODUCT TYPES
export interface Variant {
  type?: string;
  name?: string;
  options?: string[];
}

export interface Product {
  id: string;
  title: string;
  description?: string;
  price: number;
  images?: string[];
  category?: string;
  stock: number;
  variants?: Variant[];
  rating?: number;
  reviews?: number;
}

// PAYMENT TYPES
export interface Payment {
  id: string;
  orderId: string;
  amount: number;
  method: PaymentMethod;
  createdAt: string;
  status: string;
}

// REDUX STATE TYPES
export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

export interface OrdersState {
  orders: Order[];
  loading: boolean;
  error: string | null;
  currentOrder: Order | null;
}

export interface ProductsState {
  products: Product[];
  loading: boolean;
  error: string | null;
  currentProduct: Product | null;
}

export interface UsersState {
  users: User[];
  loading: boolean;
  error: string | null;
}

export interface PaymentsState {
  payments: Payment[];
  loading: boolean;
  error: string | null;
}

export interface ToastState {
  message: string;
  type: "success" | "error" | "info";
  show: boolean;
}
