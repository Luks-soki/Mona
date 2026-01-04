
import React from 'react';
import { 
  LayoutDashboard, Users, ShoppingCart, Package, 
  DollarSign, Briefcase, Users2, Settings, BarChart3 
} from 'lucide-react';
import { UserRole } from './types';

export const COLORS = {
  primary: '#0055FF',
  secondary: '#00AA88',
  dark: '#0F172A',
  light: '#F8FAFC'
};

export const EXCHANGE_RATES = {
  AOA: 1,
  USD: 915.50,
  EUR: 1005.20
};

export const formatCurrency = (value: number, currency: string = 'AOA') => {
  return new Intl.NumberFormat('pt-AO', {
    style: 'currency',
    currency: currency,
    currencyDisplay: 'symbol'
  }).format(value).replace('Kz', ' Kz');
};

export const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('pt-AO');
};

export const NAVIGATION = [
  { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/', roles: ['Admin', 'Sales', 'Finance', 'Inventory'] },
  { name: 'CRM', icon: <Users size={20} />, path: '/crm', roles: ['Admin', 'Sales'] },
  { name: 'Vendas', icon: <ShoppingCart size={20} />, path: '/sales', roles: ['Admin', 'Sales'] },
  { name: 'Stock', icon: <Package size={20} />, path: '/inventory', roles: ['Admin', 'Inventory'] },
  { name: 'Finanças', icon: <DollarSign size={20} />, path: '/finance', roles: ['Admin', 'Finance'] },
  { name: 'Relatórios', icon: <BarChart3 size={20} />, path: '/reports', roles: ['Admin', 'Finance'] },
  { name: 'RH', icon: <Users2 size={20} />, path: '/hr', roles: ['Admin'] },
  { name: 'Configurações', icon: <Settings size={20} />, path: '/settings', roles: ['Admin'] },
];

export const PAYMENT_METHODS = [
  { id: 'UNITEL_MONEY', name: 'Unitel Money', color: '#FFD700', textColor: '#000', logo: '📱' },
  { id: 'ZAP_VIVA', name: 'ZAP Viva', color: '#00adef', textColor: '#fff', logo: '📡' },
  { id: 'MCX_EXPRESS', name: 'Multicaixa Express', color: '#004a99', textColor: '#fff', logo: '💳' },
];

export const MOCK_SALES = [
  { id: 'FAT-2024-001', date: '2024-05-20', client: 'AngoMart Lda', total: 450000, status: 'CONCLUÍDA' },
  { id: 'FAT-2024-003', date: '2024-05-22', client: 'Unitel SA', total: 125000, status: 'PENDENTE' },
  { id: 'ORC-2024-002', date: '2024-05-21', client: 'Kero Supermercados', total: 1200000, status: 'ORÇAMENTO' },
];

export const MOCK_CONTACTS = [
  { id: '1', name: 'AngoMart Lda', email: 'vendas@angomart.com', phone: '923 000 001', type: 'CLIENTE', company: 'AngoMart' },
  { id: '2', name: 'Kero Supermercados', email: 'suporte@kero.ao', phone: '923 000 002', type: 'CLIENTE', company: 'Grupo Zahara' },
];

export const MOCK_PRODUCTS = [
  { id: '1', name: 'Software de Gestão X', sku: 'SGF-001', price: 150000, stock: 50, category: 'Software' },
  { id: '2', name: 'Consultoria Mensal', sku: 'CONS-01', price: 500000, stock: 10, category: 'Serviços' },
];
