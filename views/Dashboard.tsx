
import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { formatCurrency } from '../constants';
import { getFromStorage } from '../store/localStore';
import { Sale } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowUpRight, Plus, Wallet, ShoppingBag, Users, FileWarning } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';

export const Dashboard: React.FC = () => {
  const [sales, setSales] = useState<Sale[]>(getFromStorage('sales', []));
  
  const totalRevenue = sales.filter(s => s.status === 'CONCLUÍDA').reduce((acc, s) => acc + s.total, 0);
  const pendingAmount = sales.filter(s => s.status === 'PENDENTE').reduce((acc, s) => acc + s.total, 0);
  const salesCount = sales.length;

  const chartData = [
    { name: 'Seg', v: 0 }, { name: 'Ter', v: 0 }, { name: 'Qua', v: 0 },
    { name: 'Qui', v: 0 }, { name: 'Sex', v: 0 }, { name: 'Sáb', v: 0 }, { name: 'Dom', v: 0 }
  ];

  if (salesCount === 0) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-800 dark:text-white">Bem-vindo ao Grok</h1>
            <p className="text-slate-500 dark:text-slate-400">O seu negócio em Angola começa aqui.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="flex flex-col items-center justify-center py-16 text-center bg-white dark:bg-slate-900 border-dashed border-2 border-slate-200 dark:border-slate-800">
              <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 text-primary rounded-full flex items-center justify-center mb-4">
                <ShoppingBag size={32} />
              </div>
              <h3 className="text-xl font-bold dark:text-white">Nenhuma venda registada</h3>
              <p className="text-slate-500 dark:text-slate-400 max-w-sm mt-2 mb-6">Comece a emitir faturas para ver as estatísticas do seu faturamento em tempo real.</p>
              <Link to="/sales">
                <Button className="flex items-center gap-2">
                  <Plus size={18} /> Criar Primeira Fatura
                </Button>
              </Link>
            </Card>
          </div>
          
          <div className="space-y-4">
             <Card title="Próximos Passos" className="dark:text-white">
                <ul className="space-y-4 mt-4">
                   <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                      <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-[10px] font-bold">1</div>
                      Configurar Perfil da Empresa
                   </li>
                   <li className="flex items-center gap-3 text-sm text-slate-400">
                      <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center text-[10px] font-bold">2</div>
                      Adicionar Clientes ao CRM
                   </li>
                   <li className="flex items-center gap-3 text-sm text-slate-400">
                      <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center text-[10px] font-bold">3</div>
                      Emitir Fatura Fiscal
                   </li>
                </ul>
             </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-l-4 border-primary">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Faturamento Total</p>
          <h3 className="text-2xl font-black dark:text-white mt-1">{formatCurrency(totalRevenue)}</h3>
        </Card>
        <Card className="border-l-4 border-amber-500">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Pendente (Receber)</p>
          <h3 className="text-2xl font-black dark:text-white mt-1">{formatCurrency(pendingAmount)}</h3>
        </Card>
        <Card className="border-l-4 border-secondary">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Vendas Concluídas</p>
          <h3 className="text-2xl font-black dark:text-white mt-1">{sales.filter(s => s.status === 'CONCLUÍDA').length}</h3>
        </Card>
        <Card className="border-l-4 border-purple-500">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Taxas (IVA 14%)</p>
          <h3 className="text-2xl font-black dark:text-white mt-1">{formatCurrency(sales.reduce((acc, s) => acc + s.taxTotal, 0))}</h3>
        </Card>
      </div>
      {/* Gráficos e tabelas continuariam aqui com dados reais filtrados... */}
    </div>
  );
};
