
import React, { useState, useEffect, useRef } from 'react';
import { HashRouter, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { Login } from './views/Login';
import { Dashboard } from './views/Dashboard';
import { CRM } from './views/CRM';
import { Sales } from './views/Sales';
import { Inventory } from './views/Inventory';
import { Settings } from './views/Settings';
import { Finance } from './views/Finance';
import { Reports } from './views/Reports';
import { HR } from './views/HR';
import { Onboarding } from './views/Onboarding';
import { AIAssistant } from './components/AIAssistant';
import { NAVIGATION, formatDate } from './constants';
import { getFromStorage, saveToStorage } from './store/localStore';
import { User, Notification, Company } from './types';
import { LogOut, Bell, Menu, X, Search, ShieldCheck, Sun, Moon, CheckCheck, Trash2, Clock, Building2 } from 'lucide-react';

const Layout: React.FC<{ 
  children: React.ReactNode, 
  user: User, 
  onLogout: () => void, 
  toggleTheme: () => void,
  company: Company | null
}> = ({ children, user, onLogout, toggleTheme, company }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(getFromStorage('notifications', [
    {
      id: '1',
      title: 'Bem-vindo ao Grok!',
      message: 'O seu sistema de gestão inteligente está pronto para uso.',
      timestamp: new Date().toISOString(),
      isRead: false,
      type: 'success'
    }
  ]));
  
  const location = useLocation();
  const notifRef = useRef<HTMLDivElement>(null);
  const filteredNav = NAVIGATION.filter(item => item.roles.includes(user.role));

  useEffect(() => {
    const interval = setInterval(() => {
      const stored = getFromStorage('notifications', notifications);
      if (JSON.stringify(stored) !== JSON.stringify(notifications)) {
        setNotifications(stored);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [notifications]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setIsNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markAllRead = () => {
    const updated = notifications.map(n => ({ ...n, isRead: true }));
    setNotifications(updated);
    saveToStorage('notifications', updated);
  };

  const clearNotifications = () => {
    setNotifications([]);
    saveToStorage('notifications', []);
    setIsNotifOpen(false);
  };

  const markRead = (id: string) => {
    const updated = notifications.map(n => n.id === id ? { ...n, isRead: true } : n);
    setNotifications(updated);
    saveToStorage('notifications', updated);
  };

  return (
    <div className={`min-h-screen flex ${user.theme === 'dark' ? 'dark' : ''} bg-slate-50 dark:bg-slate-950 transition-colors`}>
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-72 glass border-r border-slate-200 dark:border-slate-800 fixed inset-y-0 z-40">
        <div className="p-8">
          <div className="flex items-center gap-3">
            {company?.logo ? (
              <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shadow-lg overflow-hidden border border-slate-100 dark:border-slate-700">
                <img src={company.logo} alt="Logo" className="w-full h-full object-contain p-1" />
              </div>
            ) : (
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
                <span className="font-black text-xl italic">G</span>
              </div>
            )}
            <div>
               <h1 className="text-xl font-black text-slate-800 dark:text-white tracking-tight leading-tight">Grok Gestão</h1>
               {company && <p className="text-[9px] font-bold text-slate-400 uppercase truncate max-w-[150px]">{company.name}</p>}
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1.5 px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full w-fit">
            <ShieldCheck size={12} className="text-primary" />
            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">{user.role}</span>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
          {filteredNav.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive 
                  ? 'bg-primary text-white font-bold shadow-lg shadow-primary/20' 
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
              >
                {item.icon}
                <span className="text-sm">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-6 mt-auto border-t border-slate-100 dark:border-slate-800">
          <button 
            onClick={toggleTheme}
            className="w-full flex items-center justify-center gap-2 p-3 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors text-sm font-bold mb-2"
          >
            {user.theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            Modo {user.theme === 'dark' ? 'Claro' : 'Escuro'}
          </button>
          <button 
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 p-3 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl transition-colors text-sm font-bold"
          >
            <LogOut size={18} /> Sair
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-72 min-h-screen no-print">
        <header className="sticky top-0 z-30 glass border-b border-slate-200 dark:border-slate-800 px-4 lg:px-8 py-4 flex items-center justify-between">
          <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 text-slate-600 dark:text-slate-400">
            <Menu size={24} />
          </button>
          
          <div className="hidden md:flex relative w-96">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              placeholder="Pesquisar faturas, clientes ou stock..." 
              className="w-full bg-slate-100 dark:bg-slate-900 border-none rounded-xl py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/20 dark:text-white"
            />
          </div>

          <div className="flex items-center gap-4">
            {/* Bell Button & Dropdown */}
            <div className="relative" ref={notifRef}>
              <button 
                onClick={() => setIsNotifOpen(!isNotifOpen)}
                className="p-2.5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl relative transition-colors"
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="absolute top-2 right-2.5 w-4 h-4 bg-rose-500 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white dark:border-slate-900 animate-bounce">
                    {unreadCount}
                  </span>
                )}
              </button>

              {isNotifOpen && (
                <div className="absolute right-0 mt-3 w-80 sm:w-96 glass shadow-2xl rounded-3xl border border-slate-100 dark:border-slate-800 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="p-4 bg-slate-50/50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                    <h3 className="font-bold text-sm dark:text-white">Notificações</h3>
                    <div className="flex gap-2">
                      <button onClick={markAllRead} title="Marcar todas como lidas" className="p-1.5 text-primary hover:bg-primary/10 rounded-lg transition-colors">
                        <CheckCheck size={16} />
                      </button>
                      <button onClick={clearNotifications} title="Limpar tudo" className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950 rounded-lg transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="max-h-[400px] overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="py-12 text-center">
                        <p className="text-slate-400 text-sm">Nenhuma notificação.</p>
                      </div>
                    ) : (
                      <div className="divide-y divide-slate-50 dark:divide-slate-800">
                        {notifications.map(notif => (
                          <div 
                            key={notif.id} 
                            onClick={() => markRead(notif.id)}
                            className={`p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer relative ${!notif.isRead ? 'bg-primary/5' : ''}`}
                          >
                            {!notif.isRead && <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>}
                            <div className="flex justify-between items-start mb-1">
                              <h4 className={`text-sm font-bold ${!notif.isRead ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}>
                                {notif.title}
                              </h4>
                              <div className="flex items-center gap-1 text-[10px] text-slate-400">
                                <Clock size={10} />
                                {new Date(notif.timestamp).toLocaleTimeString('pt-AO', { hour: '2-digit', minute: '2-digit' })}
                              </div>
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                              {notif.message}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-800">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-slate-800 dark:text-white">{user.name}</p>
                <p className="text-[10px] text-secondary font-medium uppercase tracking-tighter">Angola HQ</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                {user.name.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        <div className="p-4 lg:p-8 max-w-7xl mx-auto pb-24 lg:pb-8">
          {children}
        </div>
      </main>

      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)}></div>
          <div className="relative w-80 glass h-full p-6 flex flex-col dark:bg-slate-900">
             <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                   {company?.logo ? (
                     <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shadow-lg overflow-hidden border border-slate-100 dark:border-slate-700">
                       <img src={company.logo} alt="Logo" className="w-full h-full object-contain p-1" />
                     </div>
                   ) : (
                     <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
                       <span className="font-black text-xl italic">G</span>
                     </div>
                   )}
                   <h1 className="font-black text-slate-800 dark:text-white text-xl">Grok Gestão</h1>
                </div>
                <button onClick={() => setIsSidebarOpen(false)} className="dark:text-white"><X size={20} /></button>
             </div>
             <nav className="flex-1 space-y-1">
                {filteredNav.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsSidebarOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl ${location.pathname === item.path ? 'bg-primary text-white font-bold' : 'text-slate-500 dark:text-slate-400'}`}
                  >
                    {item.icon}
                    <span>{item.name}</span>
                  </Link>
                ))}
             </nav>
          </div>
        </div>
      )}

      <AIAssistant context={`Página: ${location.pathname}. Usuário: ${user.name}. Role: ${user.role}. Empresa: ${company?.name || 'Não definida'}.`} />
    </div>
  );
};

export default function App() {
  const [user, setUser] = useState<User | null>(getFromStorage('user', null));
  const [company, setCompany] = useState<Company | null>(getFromStorage('company', null));

  useEffect(() => {
    if (user?.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [user]);

  // Efeito para sincronizar a empresa se ela mudar nas definições
  useEffect(() => {
    const handleCompanyUpdate = () => {
      setCompany(getFromStorage('company', null));
    };
    window.addEventListener('companyUpdated', handleCompanyUpdate);
    return () => window.removeEventListener('companyUpdated', handleCompanyUpdate);
  }, []);

  const handleLogin = (userData: User) => {
    const sessionUser = { ...userData, theme: user?.theme || 'light' };
    setUser(sessionUser);
    saveToStorage('user', sessionUser);
  };

  const toggleTheme = () => {
    if (!user) return;
    const newTheme = user.theme === 'light' ? 'dark' : 'light';
    const updated = { ...user, theme: newTheme };
    setUser(updated);
    saveToStorage('user', updated);
  };

  const handleLogout = () => {
    setUser(null);
    saveToStorage('user', null);
  };

  if (!user) return <Login onLogin={handleLogin} />;
  
  // Se o utilizador estiver logado mas não tiver empresa configurada, obriga Onboarding
  if (!company) return <Onboarding onComplete={(comp) => setCompany(comp)} />;

  return (
    <HashRouter>
      <Layout user={user} onLogout={handleLogout} toggleTheme={toggleTheme} company={company}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/crm" element={<CRM />} />
          <Route path="/sales" element={<Sales />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/finance" element={<Finance />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/hr" element={<HR />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}
