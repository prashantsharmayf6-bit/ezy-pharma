
import { Product, Customer } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  { 
    id: '1', 
    name: 'Augmentin 625 Duo', 
    category: 'Antibiotics', 
    price: 201.50, 
    minStock: 20, 
    unit: 'Strips', 
    barcode: 'AUG625',
    batches: [
      { batchNumber: 'B2401', expiryDate: '2025-12-01', stock: 15 },
      { batchNumber: 'B2402', expiryDate: '2026-06-15', stock: 30 }
    ]
  },
  { 
    id: '2', 
    name: 'Dolo 650', 
    category: 'Analgesics', 
    price: 30.20, 
    minStock: 50, 
    unit: 'Strips', 
    barcode: 'DOLO650',
    batches: [
      { batchNumber: 'D9921', expiryDate: '2026-08-15', stock: 120 }
    ]
  },
  { 
    id: '3', 
    name: 'Telma 40', 
    category: 'Blood Pressure', 
    price: 180.00, 
    minStock: 15, 
    unit: 'Strips', 
    barcode: 'TEL40',
    batches: [
      { batchNumber: 'T101', expiryDate: '2025-03-20', stock: 8 }
    ]
  },
  { 
    id: '4', 
    name: 'Lipvas 20', 
    category: 'Cholesterol', 
    price: 150.40, 
    minStock: 10, 
    unit: 'Strips', 
    barcode: 'LIP20',
    batches: [
      { batchNumber: 'L552', expiryDate: '2025-08-10', stock: 32 }
    ]
  },
  { 
    id: '5', 
    name: 'Glycomet 500 SR', 
    category: 'Diabetes', 
    price: 45.90, 
    minStock: 20, 
    unit: 'Strips', 
    barcode: 'GLY500',
    batches: [
      { batchNumber: 'G112', expiryDate: '2026-01-05', stock: 65 }
    ]
  },
  { 
    id: '6', 
    name: 'Allegra 120mg', 
    category: 'Allergy', 
    price: 198.75, 
    minStock: 20, 
    unit: 'Strips', 
    barcode: 'ALL120',
    batches: [
      { batchNumber: 'A002', expiryDate: '2024-11-30', stock: 4 }
    ]
  }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  { id: 'c1', name: 'Rahul Sharma', phone: '9876543210', email: 'rahul@example.com', address: 'B-24, Lajpat Nagar, Delhi', prescriptionHistory: ['Augmentin', 'Telma 40'], totalSpent: 4500.20 },
  { id: 'c2', name: 'Priya Verma', phone: '9988776655', email: 'priya@example.com', address: 'Plot 42, Powai, Mumbai', prescriptionHistory: ['Glycomet'], totalSpent: 1200.50 },
  { id: 'c3', name: 'Amit Patel', phone: '9123456789', email: 'amit@example.com', address: 'Flat 502, Satellite, Ahmedabad', prescriptionHistory: ['Lipvas 20'], totalSpent: 8900.75 }
];
