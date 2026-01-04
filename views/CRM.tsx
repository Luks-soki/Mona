
import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { getFromStorage, saveToStorage } from '../store/localStore';
import { Contact } from '../types';
import { Search, UserPlus, Mail, Phone, Trash2, X, MapPin, Building2 } from 'lucide-react';

export const CRM: React.FC = () => {
  const [contacts, setContacts] = useState<Contact[]>(getFromStorage('contacts', []));
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [newContact, setNewContact] = useState<Partial<Contact>>({
    type: 'CLIENTE',
    name: '',
    email: '',
    phone: '',
    nif: '',
    company: '',
    address: ''
  });

  const handleSave = () => {
    if (!newContact.name || !newContact.nif) return;
    const contact: Contact = {
      ...(newContact as Contact),
      id: Math.random().toString(36).substr(2, 9),
    };
    const updated = [contact, ...contacts];
    setContacts(updated);
    saveToStorage('contacts', updated);
    setIsModalOpen(false);
    setNewContact({ type: 'CLIENTE', name: '', email: '', phone: '', nif: '', company: '', address: '' });
  };

  const deleteContact = (id: string) => {
    if (!confirm('Tem a certeza que deseja eliminar este contacto?')) return;
    const updated = contacts.filter(c => c.id !== id);
    setContacts(updated);
    saveToStorage('contacts', updated);
  };

  const filtered = contacts.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.nif.includes(searchTerm)
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black dark:text-white">CRM - Clientes & Fornecedores</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Gestão de parceiros de negócio.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2">
          <UserPlus size={18} /> Novo Registo
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input 
          type="text"
          placeholder="Pesquisar por nome ou NIF..."
          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20 dark:text-white"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <Card className="py-20 text-center border-dashed border-2">
           <Building2 size={48} className="mx-auto text-slate-200 mb-4" />
           <p className="text-slate-400 font-medium">Nenhum contacto encontrado.</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(contact => (
            <Card key={contact.id} className="hover:border-primary/50 transition-all group relative">
              <button 
                onClick={() => deleteContact(contact.id)}
                className="absolute top-4 right-4 p-2 text-slate-300 hover:text-rose-500 transition-colors opacity-0 group-hover:opacity-100"
              >
                <Trash2 size={16} />
              </button>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center font-black text-xl">
                  {contact.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-white leading-tight">{contact.name}</h3>
                  <p className="text-[10px] font-bold text-primary uppercase tracking-tighter mt-1">{contact.type} • NIF {contact.nif}</p>
                </div>
              </div>
              <div className="mt-6 space-y-3 pt-4 border-t border-slate-50 dark:border-slate-800">
                <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 text-xs">
                  <Mail size={14} className="text-slate-300" /> {contact.email || 'N/A'}
                </div>
                <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 text-xs">
                  <Phone size={14} className="text-slate-300" /> {contact.phone || 'N/A'}
                </div>
                <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 text-xs">
                  <MapPin size={14} className="text-slate-300" /> {contact.address || 'Luanda, Angola'}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Modal de Cadastro */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <Card className="relative w-full max-w-xl animate-in zoom-in-95 duration-200" title="Novo Contacto">
             <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="col-span-2 space-y-1">
                   <label className="text-[10px] font-black text-slate-400 uppercase">Nome Completo / Razão Social</label>
                   <input 
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 outline-none dark:text-white"
                    value={newContact.name}
                    onChange={e => setNewContact({...newContact, name: e.target.value})}
                   />
                </div>
                <div className="space-y-1">
                   <label className="text-[10px] font-black text-slate-400 uppercase">NIF</label>
                   <input 
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 outline-none dark:text-white"
                    value={newContact.nif}
                    onChange={e => setNewContact({...newContact, nif: e.target.value})}
                   />
                </div>
                <div className="space-y-1">
                   <label className="text-[10px] font-black text-slate-400 uppercase">Telemóvel</label>
                   <input 
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 outline-none dark:text-white"
                    value={newContact.phone}
                    onChange={e => setNewContact({...newContact, phone: e.target.value})}
                   />
                </div>
                <div className="col-span-2 space-y-1">
                   <label className="text-[10px] font-black text-slate-400 uppercase">E-mail</label>
                   <input 
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 outline-none dark:text-white"
                    value={newContact.email}
                    onChange={e => setNewContact({...newContact, email: e.target.value})}
                   />
                </div>
             </div>
             <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
                <Button onClick={handleSave}>Guardar Contacto</Button>
             </div>
          </Card>
        </div>
      )}
    </div>
  );
};
