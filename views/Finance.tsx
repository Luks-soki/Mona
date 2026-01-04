
import React, { useState } from 'react';
import { Card } from '../components/Card';
import { formatCurrency } from '../constants';
import { getFromStorage } from '../store/localStore';
import { Wallet, TrendingUp, TrendingDown, Clock, PieChart, Plus } from 'lucide-react';
import { Button } from '../components/Button';
import { Link } from 'react-router-dom';

export const Finance: React.FC = () => {
  const [sales] = useState(getFromStorage('sales', []));
  const [transactions] = useState(getFromStorage('transactions', []));

  const hasData = sales.length > 0 || transactions.length > 0;

  if (!hasData) {
    return (
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-black dark:text-white">Finanças</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
           <Card className="bg-slate-200/50 dark:bg-slate-900/50 border-none animate-pulse">
              <div className="h-16"></div>
           </Card>
           <Card className="bg-slate-200/50 dark:bg-slate-900/50 border-none animate-pulse">
              <div className="h-16"></div>
           </Card>
           <Card className="bg-slate-200/50 dark:bg-slate-900/50 border-none animate-pulse">
              <div className="h-16"></div>
           </Card>
        </div>

        <Card className="flex flex-col items-center justify-center py-20 text-center">
           <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
              <PieChart size={40} />
           </div>
           <h2 className="text-2xl font-bold dark:text-white">Seu Fluxo de Caixa está Vazio</h2>
           <p className="text-slate-500 dark:text-slate-400 max-w-md mt-2 mb-8">
              O Grok ainda não detetou movimentos financeiros. Comece a emitir faturas ou registe despesas para ver o seu saldo crescer.
           </p>
           <div className="flex gap-4">
              <Link to="/sales">
                 <Button className="flex items-center gap-2">
                    <Plus size={18} /> Nova Fatura
                 </Button>
              </Link>
           </div>
        </Card>
      </div>
    );
  }

  // Fallback para caso haja dados (futuro)
  return (
    <div className="space-y-6">
       <h1 className="text-2xl font-black dark:text-white">Finanças</h1>
       {/* Conteúdo financeiro real aqui */}
    </div>
  );
};
