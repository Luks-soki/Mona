
import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Company, CurrencyCode } from '../types';
import { saveToStorage } from '../store/localStore';
import { Building2, Globe, CreditCard, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const Onboarding: React.FC<{ onComplete: (company: Company) => void }> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<Company>>({
    name: '',
    nif: '',
    phone: '',
    address: '',
    defaultCurrency: 'AOA',
    country: 'Angola',
    sector: 'Comércio Geral'
  });

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else {
      const finalCompany: Company = {
        ...(formData as Company),
        id: 'comp_' + Math.random().toString(36).substr(2, 9),
        logo: '',
        website: ''
      };
      saveToStorage('company', finalCompany);
      onComplete(finalCompany);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Progress Bar */}
        <div className="flex justify-between mb-8 px-2">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black transition-all ${
                step >= s ? 'bg-primary text-white scale-110' : 'bg-slate-200 text-slate-400 dark:bg-slate-800'
              }`}>
                {step > s ? <CheckCircle2 size={16} /> : s}
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-widest hidden sm:block ${step >= s ? 'text-primary' : 'text-slate-400'}`}>
                {s === 1 ? 'Identidade' : s === 2 ? 'Localização' : 'Moeda'}
              </span>
            </div>
          ))}
        </div>

        <Card className="shadow-2xl border-none p-8 sm:p-12 relative overflow-hidden">
          {/* Background Decor */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] pointer-events-none"></div>

          {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="space-y-2">
                <h2 className="text-3xl font-black text-slate-900 dark:text-white leading-tight">Vamos configurar a sua empresa.</h2>
                <p className="text-slate-500 dark:text-slate-400">Estes dados serão usados para emitir as suas faturas oficiais.</p>
              </div>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Nome da Empresa</label>
                  <div className="relative">
                    <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white"
                      placeholder="Ex: Luanda Tech Lda"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase ml-1">NIF (Número de Identificação Fiscal)</label>
                  <div className="relative">
                    <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white"
                      placeholder="Ex: 5001234567"
                      value={formData.nif}
                      onChange={e => setFormData({...formData, nif: e.target.value})}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="space-y-2">
                <h2 className="text-3xl font-black text-slate-900 dark:text-white leading-tight">Onde está localizada?</h2>
                <p className="text-slate-500 dark:text-slate-400">Ajuda o Grok AI a calcular impostos regionais (ex: IVA).</p>
              </div>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Endereço Comercial</label>
                  <textarea 
                    rows={3}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white"
                    placeholder="Ex: Rua Direita da Samba, Luanda, Angola"
                    value={formData.address}
                    onChange={e => setFormData({...formData, address: e.target.value})}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Sector de Actividade</label>
                  <select 
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 outline-none dark:text-white"
                    value={formData.sector}
                    onChange={e => setFormData({...formData, sector: e.target.value})}
                  >
                    <option>Comércio Geral</option>
                    <option>Tecnologia e Serviços</option>
                    <option>Restauração</option>
                    <option>Imobiliária</option>
                    <option>Logística</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500 text-center">
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-4">
                <Globe size={40} />
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-black text-slate-900 dark:text-white leading-tight">Moeda e Finanças.</h2>
                <p className="text-slate-500 dark:text-slate-400">Qual a moeda principal para a sua faturação?</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4">
                {(['AOA', 'USD', 'EUR'] as CurrencyCode[]).map((curr) => (
                  <button
                    key={curr}
                    onClick={() => setFormData({...formData, defaultCurrency: curr})}
                    className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${
                      formData.defaultCurrency === curr 
                      ? 'border-primary bg-primary/5 text-primary' 
                      : 'border-slate-100 dark:border-slate-800 text-slate-400 hover:border-slate-200'
                    }`}
                  >
                    <CreditCard size={24} />
                    <span className="font-black text-lg">{curr}</span>
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-400">Poderá ativar outras moedas nas configurações mais tarde.</p>
            </div>
          )}

          <div className="mt-12 flex justify-between items-center pt-8 border-t border-slate-100 dark:border-slate-800">
            {step > 1 ? (
              <button 
                onClick={() => setStep(step - 1)}
                className="text-slate-400 font-bold hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
              >
                Voltar
              </button>
            ) : <div></div>}
            
            <Button 
              size="lg" 
              className="px-10 flex items-center gap-2"
              onClick={handleNext}
              disabled={step === 1 && (!formData.name || !formData.nif)}
            >
              {step === 3 ? 'Finalizar e Abrir Painel' : 'Continuar'}
              <ArrowRight size={18} />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};
