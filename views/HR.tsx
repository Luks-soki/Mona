
import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { getFromStorage, saveToStorage } from '../store/localStore';
import { Employee, Notification } from '../types';
import { formatCurrency } from '../constants';
import { Users2, UserPlus, Briefcase, Mail, Trash2, TrendingUp, DollarSign } from 'lucide-react';

export const HR: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>(getFromStorage('employees', []));
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newEmp, setNewEmp] = useState<Partial<Employee>>({
    name: '',
    position: '',
    salary: 0,
    email: '',
    status: 'ATIVO',
    startDate: new Date().toISOString().split('T')[0]
  });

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

  const handleSave = () => {
    if (!newEmp.name || !newEmp.position) return;
    const emp: Employee = {
      ...(newEmp as Employee),
      id: Math.random().toString(36).substr(2, 9),
    };
    const updated = [emp, ...employees];
    setEmployees(updated);
    saveToStorage('employees', updated);
    
    // Trigger Notification
    addNotification(
      'Novo Colaborador',
      `${emp.name} foi registado no cargo de ${emp.position} com salário de ${formatCurrency(emp.salary)}.`,
      'info'
    );

    setIsModalOpen(false);
    setNewEmp({ name: '', position: '', salary: 0, email: '', status: 'ATIVO', startDate: new Date().toISOString().split('T')[0] });
  };

  const deleteEmp = (id: string) => {
    if (!confirm('Eliminar este colaborador?')) return;
    const updated = employees.filter(e => e.id !== id);
    setEmployees(updated);
    saveToStorage('employees', updated);
  };

  const totalPayroll = employees.reduce((acc, e) => acc + e.salary, 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black dark:text-white">Recursos Humanos</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Controlo de capital humano e folha de salário.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2">
          <UserPlus size={18} /> Novo Colaborador
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-l-4 border-primary">
          <h4 className="text-xs font-bold text-slate-400 uppercase">Total Staff</h4>
          <p className="text-2xl font-black dark:text-white mt-1">{employees.length}</p>
        </Card>
        <Card className="border-l-4 border-emerald-500">
          <h4 className="text-xs font-bold text-slate-400 uppercase">Folha Mensal Estimada</h4>
          <p className="text-2xl font-black dark:text-white mt-1">{formatCurrency(totalPayroll)}</p>
        </Card>
        <Card className="border-l-4 border-amber-500">
          <h4 className="text-xs font-bold text-slate-400 uppercase">Custo Médio p/ Cabeça</h4>
          <p className="text-2xl font-black dark:text-white mt-1">{formatCurrency(employees.length ? totalPayroll / employees.length : 0)}</p>
        </Card>
      </div>

      <Card>
        {employees.length === 0 ? (
          <div className="py-20 text-center flex flex-col items-center">
             <Users2 size={48} className="text-slate-100 mb-4" />
             <p className="text-slate-400">Ainda não há colaboradores registados.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
             <table className="w-full text-left">
                <thead>
                   <tr className="border-b border-slate-100 dark:border-slate-800 text-[10px] uppercase font-black text-slate-400">
                      <th className="pb-4">Colaborador</th>
                      <th className="pb-4">Cargo</th>
                      <th className="pb-4 text-right">Salário Base</th>
                      <th className="pb-4 text-center">Status</th>
                      <th className="pb-4"></th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                   {employees.map(emp => (
                     <tr key={emp.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
                        <td className="py-4">
                           <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-500">
                                {emp.name.charAt(0)}
                              </div>
                              <div>
                                 <p className="font-bold text-sm dark:text-white">{emp.name}</p>
                                 <p className="text-[10px] text-slate-400">{emp.email}</p>
                              </div>
                           </div>
                        </td>
                        <td className="py-4 text-sm text-slate-600 dark:text-slate-400">{emp.position}</td>
                        <td className="py-4 text-right font-black text-slate-700 dark:text-slate-200">{formatCurrency(emp.salary)}</td>
                        <td className="py-4">
                           <div className="flex justify-center">
                              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[9px] font-black uppercase">
                                 {emp.status}
                              </span>
                           </div>
                        </td>
                        <td className="py-4 text-right">
                           <button onClick={() => deleteEmp(emp.id)} className="p-2 text-slate-300 hover:text-rose-500 transition-colors">
                              <Trash2 size={18} />
                           </button>
                        </td>
                     </tr>
                   ))}
                </tbody>
             </table>
          </div>
        )}
      </Card>

      {/* Modal RH */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <Card className="relative w-full max-w-xl animate-in zoom-in-95 duration-200" title="Novo Colaborador">
             <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="col-span-2 space-y-1">
                   <label className="text-[10px] font-black text-slate-400 uppercase">Nome Completo</label>
                   <input 
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 outline-none dark:text-white"
                    value={newEmp.name}
                    onChange={e => setNewEmp({...newEmp, name: e.target.value})}
                   />
                </div>
                <div className="space-y-1">
                   <label className="text-[10px] font-black text-slate-400 uppercase">Cargo / Função</label>
                   <input 
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 outline-none dark:text-white"
                    value={newEmp.position}
                    onChange={e => setNewEmp({...newEmp, position: e.target.value})}
                   />
                </div>
                <div className="space-y-1">
                   <label className="text-[10px] font-black text-slate-400 uppercase">Salário (Kz)</label>
                   <input 
                    type="number"
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 outline-none dark:text-white"
                    value={newEmp.salary}
                    onChange={e => setNewEmp({...newEmp, salary: Number(e.target.value)})}
                   />
                </div>
                <div className="space-y-1">
                   <label className="text-[10px] font-black text-slate-400 uppercase">E-mail</label>
                   <input 
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 outline-none dark:text-white"
                    value={newEmp.email}
                    onChange={e => setNewEmp({...newEmp, email: e.target.value})}
                   />
                </div>
                <div className="space-y-1">
                   <label className="text-[10px] font-black text-slate-400 uppercase">Data de Início</label>
                   <input 
                    type="date"
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 outline-none dark:text-white"
                    value={newEmp.startDate}
                    onChange={e => setNewEmp({...newEmp, startDate: e.target.value})}
                   />
                </div>
             </div>
             <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
                <Button onClick={handleSave}>Registar Colaborador</Button>
             </div>
          </Card>
        </div>
      )}
    </div>
  );
};
