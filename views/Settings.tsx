
import React, { useState, useRef } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Company } from '../types';
import { getFromStorage, saveToStorage } from '../store/localStore';
import { Globe, Shield, Wallet, Bell, Save, Camera, Flag, Plus, Trash2 } from 'lucide-react';

export const Settings: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [company, setCompany] = useState<Company>(getFromStorage('company', {
    id: '1',
    name: 'Minha Empresa Lda',
    nif: '5001234567',
    phone: '923 000 000',
    address: 'Luanda, Angola',
    website: 'www.empresa.ao',
    logo: '',
    defaultCurrency: 'AOA',
    country: 'Angola',
    sector: 'Geral'
  }));

  const handleSave = () => {
    saveToStorage('company', company);
    // Dispara um evento customizado para que outros componentes (como o App Layout) saibam que a empresa mudou
    window.dispatchEvent(new Event('companyUpdated'));
    alert('Configurações salvas com sucesso no seu navegador!');
  };

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 1024 * 1024) { // Limite de 1MB para evitar sobrecarga do localStorage
        alert('O logótipo é demasiado grande. Por favor, escolha uma imagem com menos de 1MB.');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setCompany({ ...company, logo: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
    setCompany({ ...company, logo: '' });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black dark:text-white">Configurações</h1>
        <Button onClick={handleSave} className="flex items-center gap-2">
          <Save size={18} /> Salvar Alterações
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
           <div className="flex flex-col items-center py-6">
              <div className="relative group">
                 <div className="w-40 h-40 rounded-3xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 overflow-hidden border-2 border-dashed border-slate-300 dark:border-slate-700">
                    {company.logo ? (
                      <img src={company.logo} alt="Logo" className="w-full h-full object-contain p-2" />
                    ) : (
                      <Camera size={40} />
                    )}
                 </div>
                 <div className="absolute -bottom-2 -right-2 flex gap-2">
                    {company.logo && (
                       <button 
                        onClick={removeLogo}
                        className="p-2 bg-rose-500 text-white rounded-xl shadow-lg hover:scale-110 transition-transform"
                        title="Remover Logótipo"
                       >
                          <Trash2 size={16} />
                       </button>
                    )}
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="p-2 bg-primary text-white rounded-xl shadow-lg hover:scale-110 transition-transform"
                      title="Upload Logótipo"
                    >
                      <Plus size={16} />
                    </button>
                 </div>
                 <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*" 
                    onChange={handleLogoUpload} 
                 />
              </div>
              <h3 className="mt-6 font-bold dark:text-white text-center leading-tight">{company.name}</h3>
              <p className="text-xs text-slate-500 mt-1 uppercase font-black tracking-widest">NIF: {company.nif}</p>
           </div>
        </Card>

        <div className="lg:col-span-2 space-y-6">
          <Card title="Perfil Corporativo">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="md:col-span-2 space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Nome da Empresa</label>
                <input 
                  value={company.name}
                  onChange={e => setCompany({...company, name: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 outline-none dark:text-white text-sm"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">País Sede</label>
                <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3">
                  <Flag size={16} className="text-slate-400" />
                  <select 
                    value={company.country}
                    onChange={e => setCompany({...company, country: e.target.value})}
                    className="flex-1 bg-transparent outline-none dark:text-white text-sm"
                  >
                    <option value="Angola">Angola</option>
                    <option value="Portugal">Portugal</option>
                    <option value="Brasil">Brasil</option>
                    <option value="Moçambique">Moçambique</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">NIF</label>
                <input 
                  value={company.nif}
                  onChange={e => setCompany({...company, nif: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 outline-none dark:text-white text-sm"
                />
              </div>
              <div className="md:col-span-2 space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Endereço Comercial</label>
                <textarea 
                  rows={2}
                  value={company.address}
                  onChange={e => setCompany({...company, address: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 outline-none dark:text-white text-sm"
                />
              </div>
            </div>
          </Card>

          <Card title="Preferências do Sistema">
             <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                <div>
                   <p className="font-bold text-sm dark:text-white">Moeda Padrão</p>
                   <p className="text-xs text-slate-500">Defina a moeda para relatórios e faturas.</p>
                </div>
                <select 
                  value={company.defaultCurrency}
                  onChange={e => setCompany({...company, defaultCurrency: e.target.value as any})}
                  className="bg-white dark:bg-slate-800 border-none rounded-lg text-sm p-2 font-bold dark:text-white outline-none ring-1 ring-slate-200 dark:ring-slate-700"
                >
                   <option value="AOA">Kwanza (AOA)</option>
                   <option value="USD">Dólar (USD)</option>
                   <option value="EUR">Euro (EUR)</option>
                </select>
             </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
