
import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { formatCurrency } from '../constants';
import { getFromStorage, saveToStorage } from '../store/localStore';
import { Product } from '../types';
import { Package, Plus, AlertTriangle, Search, Trash2, Box, Briefcase } from 'lucide-react';

export const Inventory: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(getFromStorage('products', []));
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [newItem, setNewItem] = useState<Partial<Product>>({
    name: '',
    sku: '',
    price: 0,
    stock: 0,
    category: 'Geral',
    type: 'PRODUTO'
  });

  const handleSave = () => {
    if (!newItem.name || !newItem.price) return;
    const item: Product = {
      ...(newItem as Product),
      id: Math.random().toString(36).substr(2, 9),
      sku: newItem.sku || `SKU-${Date.now().toString().slice(-6)}`
    };
    const updated = [item, ...products];
    setProducts(updated);
    saveToStorage('products', updated);
    setIsModalOpen(false);
    setNewItem({ name: '', sku: '', price: 0, stock: 0, category: 'Geral', type: 'PRODUTO' });
  };

  const deleteItem = (id: string) => {
    if (!confirm('Eliminar este item do inventário?')) return;
    const updated = products.filter(p => p.id !== id);
    setProducts(updated);
    saveToStorage('products', updated);
  };

  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalValue = products.reduce((acc, p) => acc + (p.price * (p.stock || 0)), 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black dark:text-white">Stock & Serviços</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Controle de bens e serviços comercializáveis.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2">
          <Plus size={18} /> Novo Item
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-l-4 border-emerald-500">
          <h4 className="text-xs font-bold text-slate-400 uppercase">Itens Ativos</h4>
          <p className="text-2xl font-black dark:text-white mt-1">{products.length}</p>
        </Card>
        <Card className="border-l-4 border-amber-500">
          <h4 className="text-xs font-bold text-slate-400 uppercase">Stock Crítico</h4>
          <p className="text-2xl font-black dark:text-white mt-1">{products.filter(p => p.type === 'PRODUTO' && p.stock < 5).length}</p>
        </Card>
        <Card className="border-l-4 border-primary">
          <h4 className="text-xs font-bold text-slate-400 uppercase">Valor em Stock</h4>
          <p className="text-2xl font-black dark:text-white mt-1">{formatCurrency(totalValue)}</p>
        </Card>
      </div>

      <Card>
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text"
            placeholder="Pesquisar por nome ou SKU..."
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20 dark:text-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {filtered.length === 0 ? (
          <div className="py-12 text-center text-slate-400">Nenhum item registado.</div>
        ) : (
          <div className="space-y-3">
            {filtered.map(product => (
              <div key={product.id} className="group flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl hover:shadow-lg transition-all gap-4">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${product.type === 'PRODUTO' ? 'bg-blue-50 text-blue-500' : 'bg-purple-50 text-purple-500'}`}>
                    {product.type === 'PRODUTO' ? <Box size={24} /> : <Briefcase size={24} />}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 dark:text-white">{product.name}</h3>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{product.sku} • {product.category}</p>
                  </div>
                </div>
                <div className="flex items-center gap-8">
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Preço Base</p>
                    <p className="font-black text-primary">{formatCurrency(product.price)}</p>
                  </div>
                  {product.type === 'PRODUTO' && (
                    <div className="text-right min-w-[80px]">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Stock</p>
                      <div className="flex items-center justify-end gap-2">
                        <p className={`font-bold ${product.stock < 5 ? 'text-amber-600' : 'text-slate-800 dark:text-slate-200'}`}>
                          {product.stock} un
                        </p>
                        {product.stock < 5 && <AlertTriangle size={14} className="text-amber-500" />}
                      </div>
                    </div>
                  )}
                  <button onClick={() => deleteItem(product.id)} className="p-2 text-slate-300 hover:text-rose-500 transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Modal Cadastro Item */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <Card className="relative w-full max-w-xl animate-in zoom-in-95 duration-200" title="Novo Item">
             <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="col-span-2 space-y-1">
                   <label className="text-[10px] font-black text-slate-400 uppercase">Tipo</label>
                   <div className="flex gap-2">
                      <button 
                        onClick={() => setNewItem({...newItem, type: 'PRODUTO'})}
                        className={`flex-1 py-3 rounded-xl border-2 font-bold text-xs transition-all ${newItem.type === 'PRODUTO' ? 'border-primary bg-blue-50 text-primary' : 'border-slate-100 text-slate-400'}`}
                      >Produto</button>
                      <button 
                        onClick={() => setNewItem({...newItem, type: 'SERVIÇO'})}
                        className={`flex-1 py-3 rounded-xl border-2 font-bold text-xs transition-all ${newItem.type === 'SERVIÇO' ? 'border-primary bg-blue-50 text-primary' : 'border-slate-100 text-slate-400'}`}
                      >Serviço</button>
                   </div>
                </div>
                <div className="col-span-2 space-y-1">
                   <label className="text-[10px] font-black text-slate-400 uppercase">Nome Comercial</label>
                   <input 
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 outline-none dark:text-white"
                    value={newItem.name}
                    onChange={e => setNewItem({...newItem, name: e.target.value})}
                   />
                </div>
                <div className="space-y-1">
                   <label className="text-[10px] font-black text-slate-400 uppercase">Preço de Venda (Kz)</label>
                   <input 
                    type="number"
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 outline-none dark:text-white"
                    value={newItem.price}
                    onChange={e => setNewItem({...newItem, price: Number(e.target.value)})}
                   />
                </div>
                {newItem.type === 'PRODUTO' && (
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase">Quantidade Inicial</label>
                    <input 
                      type="number"
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 outline-none dark:text-white"
                      value={newItem.stock}
                      onChange={e => setNewItem({...newItem, stock: Number(e.target.value)})}
                    />
                  </div>
                )}
             </div>
             <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
                <Button onClick={handleSave}>Adicionar ao Sistema</Button>
             </div>
          </Card>
        </div>
      )}
    </div>
  );
};
