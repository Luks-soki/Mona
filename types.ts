
export type CurrencyCode = 'AOA' | 'USD' | 'EUR';
export type UserRole = 'Admin' | 'Sales' | 'Finance' | 'Inventory';

export interface Company {
  id: string;
  name: string;
  nif: string;
  phone: string;
  address: string;
  website: string;
  logo: string;
  defaultCurrency: CurrencyCode;
  country: string;
  sector: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  theme: 'light' | 'dark';
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  nif: string;
  type: 'CLIENTE' | 'FORNECEDOR';
  company?: string;
  address?: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  category: string;
  type: 'PRODUTO' | 'SERVIÇO';
}

export interface Employee {
  id: string;
  name: string;
  position: string;
  salary: number;
  startDate: string;
  email: string;
  status: 'ATIVO' | 'FÉRIAS' | 'INATIVO';
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  taxRate: number;
}

export interface Sale {
  id: string;
  invoiceNumber: string;
  date: string;
  dueDate: string;
  clientName: string;
  clientNif: string;
  items: InvoiceItem[];
  subtotal: number;
  taxTotal: number;
  total: number;
  status: 'CONCLUÍDA' | 'ORÇAMENTO' | 'PENDENTE' | 'ANULADA';
  paymentMethod?: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  module: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  type: 'info' | 'success' | 'warning' | 'error';
}
