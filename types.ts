
export interface Batch {
  batchNumber: string;
  expiryDate: string;
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number; // MRP in ₹
  minStock: number;
  unit: string;
  barcode: string;
  batches: Batch[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedBatch: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  prescriptionHistory: string[];
  totalSpent: number;
}

export interface SaleRecord {
  id: string;
  timestamp: Date;
  customerId?: string;
  items: CartItem[];
  subtotal: number;
  gst: number;
  discount: number;
  total: number;
  paymentMethod: 'Cash' | 'UPI' | 'Card' | 'Insurance' | 'Credit' | 'Others';
}

export interface AppSettings {
  appName: string;
  logoUrl: string;
  storeAddress: string;
  gstNumber: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Staff' | 'Manager';
  lastActive: string;
}

export type View = 'dashboard' | 'pos' | 'inventory' | 'customers' | 'analytics' | 'sales_report' | 'settings';

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount);
};
