
import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { formatCurrency, formatDate, PAYMENT_METHODS } from '../constants';
import { getFromStorage, saveToStorage } from '../store/localStore';
import { Sale, InvoiceItem, Notification } from '../types';
import { FilePlus, Printer, Download, Trash2, Plus, ArrowLeft, CheckCircle2, Loader2 } from 'lucide-react';

export const Sales: React.FC = () => {
  const [sales, setSales] = useState<Sale[]>(getFromStorage('sales', []));
  const [view, setView] = useState<'LIST' | 'CREATE' | 'VIEW'>('LIST');
  const [selectedSale, setSelectedSale] = useState<Sale | null>(null);
  
  // Create New Sale State
  const [newClient, setNewClient] = useState('');
  const [newItems, setNewItems] = useState<Partial<InvoiceItem>[]>([{ id: '1', description: '', quantity: 1, unitPrice: 0, taxRate: 0.14 }]);

  const addNotification = (title: string, message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
    const existing = getFromStorage<Notification[]>('notifications', []);
    const newNotif: Notification = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      message,
      timestamp: new Date().toISOString(),
      isRead: false,
      type
    };
    saveToStorage('notifications', [newNotif, ...existing]);
  };

  const saveSale = () => {
    const subtotal = newItems.reduce((acc, item) => acc + (item.quantity! * item.unitPrice!), 0);
    const taxTotal = subtotal * 0.14;
    const sale: Sale = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      invoiceNumber: `FT GROK/${new Date().getFullYear()}/${sales.length + 1}`,
      date: new Date().toISOString(),
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      clientName: newClient,
      clientNif: '999999999',
      items: newItems as InvoiceItem[],
      subtotal,
      taxTotal,
      total: subtotal + taxTotal,
      status: 'PENDENTE'
    };

    const updated = [sale, ...sales];
    setSales(updated);
    saveToStorage('sales', updated);
    
    // Trigger Notification
    addNotification(
      'Documento Emitido',
      `Fatura ${sale.invoiceNumber} emitida para ${sale.clientName} no valor de ${formatCurrency(sale.total)}.`,
      'success'
    );

    setView('LIST');
    setNewClient('');
    setNewItems([{ id: '1', description: '', quantity: 1, unitPrice: 0, taxRate: 0.14 }]);
  };

  const printInvoice = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {view === 'LIST' && (
        <>
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-black dark:text-white">Faturação</h1>
            <Button onClick={() => setView('CREATE')} className="flex items-center gap-2">
              <FilePlus size={18} /> Nova Fatura
            </Button>
          </div>

          <Card>
            {sales.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-slate-400">Nenhum documento emitido.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 text-xs uppercase font-bold">
                      <th className="pb-4">Nº Documento</th>
                      <th className="pb-4">Cliente</th>
                      <th className="pb-4">Data</th>
                      <th className="pb-4 text-right">Total</th>
                      <th className="pb-4 text-center">Status</th>
                      <th className="pb-4"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                    {sales.map(sale => (
                      <tr key={sale.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors cursor-pointer" onClick={() => { setSelectedSale(sale); setView('VIEW'); }}>
                        <td className="py-4 font-bold text-sm dark:text-slate-200">{sale.invoiceNumber}</td>
                        <td className="py-4 text-sm text-slate-600 dark:text-slate-400">{sale.clientName}</td>
                        <td className="py-4 text-xs text-slate-400">{formatDate(sale.date)}</td>
                        <td className="py-4 text-right font-black text-primary">{formatCurrency(sale.total)}</td>
                        <td className="py-4">
                          <div className="flex justify-center">
                             <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${sale.status === 'PENDENTE' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                                {sale.status}
                             </span>
                          </div>
                        </td>
                        <td className="py-4 text-right">
                          <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); setSelectedSale(sale); printInvoice(); }}>
                            <Printer size={16} />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </>
      )}

      {view === 'CREATE' && (
        <div className="max-w-4xl mx-auto space-y-6 animate-in slide-in-from-right duration-300">
          <div className="flex items-center gap-4">
             <button onClick={() => setView('LIST')} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors dark:text-white">
                <ArrowLeft size={20} />
             </button>
             <h2 className="text-xl font-black dark:text-white">Novo Documento</h2>
          </div>

          <Card title="Dados do Cliente">
             <input 
               placeholder="Nome do Cliente / Empresa"
               className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 outline-none dark:text-white"
               value={newClient}
               onChange={e => setNewClient(e.target.value)}
             />
          </Card>

          <Card title="Itens da Fatura">
             <div className="space-y-4">
                {newItems.map((item, idx) => (
                  <div key={idx} className="grid grid-cols-12 gap-3 items-end">
                    <div className="col-span-6 space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Descrição</label>
                      <input 
                        className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-sm dark:text-white"
                        value={item.description}
                        onChange={e => {
                          const updated = [...newItems];
                          updated[idx].description = e.target.value;
                          setNewItems(updated);
                        }}
                      />
                    </div>
                    <div className="col-span-2 space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Qtd</label>
                      <input 
                        type="number"
                        className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-sm dark:text-white"
                        value={item.quantity}
                        onChange={e => {
                          const updated = [...newItems];
                          updated[idx].quantity = Number(e.target.value);
                          setNewItems(updated);
                        }}
                      />
                    </div>
                    <div className="col-span-3 space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Preço (Kz)</label>
                      <input 
                        type="number"
                        className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-sm dark:text-white"
                        value={item.unitPrice}
                        onChange={e => {
                          const updated = [...newItems];
                          updated[idx].unitPrice = Number(e.target.value);
                          setNewItems(updated);
                        }}
                      />
                    </div>
                    <div className="col-span-1">
                      <button className="p-2 text-rose-500" onClick={() => setNewItems(newItems.filter((_, i) => i !== idx))}>
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
                <button 
                  onClick={() => setNewItems([...newItems, { id: Date.now().toString(), description: '', quantity: 1, unitPrice: 0, taxRate: 0.14 }])}
                  className="text-primary text-xs font-bold flex items-center gap-1 hover:underline"
                >
                  <Plus size={14} /> Adicionar Linha
                </button>
             </div>
          </Card>

          <div className="flex justify-end gap-3">
             <Button variant="outline" onClick={() => setView('LIST')}>Cancelar</Button>
             <Button onClick={saveSale} disabled={!newClient || newItems[0].description === ''}>Gerar Fatura Proforma</Button>
          </div>
        </div>
      )}

      {/* Invoice View / Print Template */}
      {view === 'VIEW' && selectedSale && (
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex items-center justify-between no-print">
            <button onClick={() => setView('LIST')} className="flex items-center gap-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white">
              <ArrowLeft size={20} /> Voltar
            </button>
            <div className="flex gap-2">
              <Button variant="outline" onClick={printInvoice} className="flex items-center gap-2">
                <Printer size={18} /> Imprimir / PDF
              </Button>
              <Button onClick={() => setView('LIST')}>Concluído</Button>
            </div>
          </div>

          <div className="bg-white p-12 shadow-2xl rounded-3xl border border-slate-100 text-slate-800" id="printable-invoice">
             <div className="flex justify-between items-start mb-12">
                <div>
                  <h1 className="text-3xl font-black text-primary">Grok Gestão</h1>
                  <p className="text-xs text-slate-400 mt-1 uppercase font-bold tracking-widest">Tecnologia para Angola</p>
                </div>
                <div className="text-right">
                  <h2 className="text-xl font-bold uppercase">{selectedSale.status === 'ORÇAMENTO' ? 'ORÇAMENTO' : 'FATURA'}</h2>
                  <p className="font-bold text-slate-500">{selectedSale.invoiceNumber}</p>
                  <p className="text-xs text-slate-400 mt-1">Data de Emissão: {formatDate(selectedSale.date)}</p>
                </div>
             </div>

             <div className="grid grid-cols-2 gap-12 mb-12">
                <div>
                   <p className="text-[10px] font-black text-slate-400 uppercase mb-2">De:</p>
                   <p className="font-bold">Minha Empresa Lda</p>
                   <p className="text-sm text-slate-500">NIF: 5001234567</p>
                   <p className="text-sm text-slate-500">Luanda, Angola</p>
                </div>
                <div className="text-right">
                   <p className="text-[10px] font-black text-slate-400 uppercase mb-2">Para:</p>
                   <p className="font-bold">{selectedSale.clientName}</p>
                   <p className="text-sm text-slate-500">NIF: {selectedSale.clientNif}</p>
                </div>
             </div>

             <table className="w-full mb-12">
                <thead>
                   <tr className="border-b-2 border-slate-100 text-[10px] uppercase font-black text-slate-400">
                      <th className="py-3 text-left">Descrição</th>
                      <th className="py-3 text-center">Qtd</th>
                      <th className="py-3 text-right">P. Unitário</th>
                      <th className="py-3 text-right">IVA (14%)</th>
                      <th className="py-3 text-right">Total</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                   {selectedSale.items.map((item, i) => (
                     <tr key={i}>
                        <td className="py-4 font-medium">{item.description}</td>
                        <td className="py-4 text-center">{item.quantity}</td>
                        <td className="py-4 text-right">{formatCurrency(item.unitPrice)}</td>
                        <td className="py-4 text-right">{formatCurrency(item.unitPrice * item.quantity * 0.14)}</td>
                        <td className="py-4 text-right font-bold">{formatCurrency(item.unitPrice * item.quantity * 1.14)}</td>
                     </tr>
                   ))}
                </tbody>
             </table>

             <div className="flex justify-end">
                <div className="w-64 space-y-3">
                   <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Subtotal:</span>
                      <span className="font-bold">{formatCurrency(selectedSale.subtotal)}</span>
                   </div>
                   <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Total IVA:</span>
                      <span className="font-bold">{formatCurrency(selectedSale.taxTotal)}</span>
                   </div>
                   <div className="flex justify-between text-xl border-t border-slate-100 pt-3">
                      <span className="font-black">Total:</span>
                      <span className="font-black text-primary">{formatCurrency(selectedSale.total)}</span>
                   </div>
                </div>
             </div>

             <div className="mt-24 border-t border-slate-100 pt-8 text-[10px] text-slate-400 text-center leading-relaxed">
                <p>Processado por computador • Grok Gestão ERP • Luanda, Angola</p>
                <p className="mt-1">Obrigado pela sua preferência!</p>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};
