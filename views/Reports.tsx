
import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { getFromStorage } from '../store/localStore';
import { FileBarChart, Download, BarChart3, Info, Sparkles } from 'lucide-react';

export const Reports: React.FC = () => {
  const [sales] = useState(getFromStorage('sales', []));
  const hasData = sales.length > 0;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black dark:text-white">Relatórios e BI</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Dados estratégicos para o seu crescimento em Angola.</p>
        </div>
        {hasData && (
          <Button className="flex items-center gap-2">
            <Download size={18} /> Exportar Balanço (PDF)
          </Button>
        )}
      </div>

      {!hasData ? (
        <div className="space-y-6">
          <Card className="bg-gradient-to-br from-primary/10 to-transparent border-primary/20 p-8">
             <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-2xl shadow-xl flex items-center justify-center text-primary">
                   <Sparkles size={32} />
                </div>
                <div className="flex-1 text-center md:text-left">
                   <h3 className="text-xl font-black dark:text-white">Grok AI está a aguardar...</h3>
                   <p className="text-slate-500 dark:text-slate-400 mt-1">
                      A nossa inteligência artificial precisa de pelo menos <strong>3 faturas</strong> para começar a gerar previsões de receita e relatórios de performance.
                   </p>
                </div>
                <div className="bg-primary text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-primary/20">
                   Aguardando Dados
                </div>
             </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 opacity-50 pointer-events-none">
            {[
              { title: 'Vendas por Província', description: 'Distribuição regional.' },
              { title: 'Custos AGT', description: 'Previsão de impostos e taxas.' },
              { title: 'Top Clientes', description: 'Ranking de faturação.' },
            ].map((r, i) => (
              <Card key={i} className="border-dashed border-2 border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-100 dark:bg-slate-800 text-slate-400 rounded-xl">
                    <FileBarChart size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-400">{r.title}</h3>
                    <p className="text-[10px] text-slate-300">Sem dados suficientes</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
           {/* Relatórios reais apareceriam aqui */}
        </div>
      )}
    </div>
  );
};
