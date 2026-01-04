
import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Bot, UserPlus, LogIn, Loader2, Mail, Lock, User as UserIcon, AlertCircle } from 'lucide-react';
import { User, UserRole } from '../types';
import { getFromStorage, saveToStorage } from '../store/localStore';

export const Login: React.FC<{ onLogin: (user: User) => void }> = ({ onLogin }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>('Admin');

  const handleGoogleAuth = () => {
    setError('');
    setIsLoading(true);
    // Simulação de delay de OAuth
    setTimeout(() => {
      const googleUser: User = { 
        id: 'google_' + Math.random().toString(36).substr(2, 9),
        name: 'Utilizador Google', 
        email: 'utilizador@gmail.com',
        role: 'Admin',
        theme: 'light'
      };
      // Em uma app real, guardaríamos/verificaríamos no DB
      onLogin(googleUser);
      setIsLoading(false);
    }, 1500);
  };

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      const users = getFromStorage<any[]>('registered_users', []);

      if (isRegistering) {
        // Lógica de Registo
        const userExists = users.some(u => u.email === email);
        if (userExists) {
          setError('Este e-mail já está registado no sistema.');
          setIsLoading(false);
          return;
        }

        const newUser = {
          id: Math.random().toString(36).substr(2, 9),
          name: name || 'Utilizador',
          email,
          password, // Em produção, NUNCA guardar password em plain text
          role: 'Admin', // Primeiro utilizador de uma empresa costuma ser Admin
          theme: 'light'
        };

        const updatedUsers = [...users, newUser];
        saveToStorage('registered_users', updatedUsers);
        
        // Login automático após registo
        onLogin({
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role as UserRole,
          theme: 'light'
        });
      } else {
        // Lógica de Login
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
          onLogin({
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role as UserRole,
            theme: user.theme || 'light'
          });
        } else {
          // Credenciais de fallback para facilitar teste
          if (email === 'admin@grok.ao' && password === 'admin') {
            onLogin({
              id: 'admin-1',
              name: 'Admin Demo',
              email: 'admin@grok.ao',
              role: 'Admin',
              theme: 'light'
            });
          } else {
            setError('E-mail ou senha incorretos. Tente admin@grok.ao / admin');
          }
        }
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4 relative overflow-hidden transition-colors">
      {/* Background Decorativo Profissional */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-primary/5 blur-[150px] rounded-full"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-secondary/5 blur-[150px] rounded-full"></div>

      <div className="w-full max-w-md space-y-8 relative z-10">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-[2rem] shadow-2xl shadow-primary/20 mb-2 transform hover:scale-105 transition-transform">
            <Bot size={44} className="text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">Grok Gestão</h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium mt-1">
              {isRegistering ? 'Comece a impulsionar o seu negócio hoje.' : 'Bem-vindo de volta ao seu painel de controlo.'}
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 overflow-hidden transition-all">
          {/* Tabs */}
          <div className="flex border-b border-slate-100 dark:border-slate-800">
            <button 
              onClick={() => { setIsRegistering(false); setError(''); }}
              className={`flex-1 py-4 text-sm font-bold transition-all ${!isRegistering ? 'text-primary border-b-2 border-primary' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'}`}
            >
              Entrar
            </button>
            <button 
              onClick={() => { setIsRegistering(true); setError(''); }}
              className={`flex-1 py-4 text-sm font-bold transition-all ${isRegistering ? 'text-primary border-b-2 border-primary' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'}`}
            >
              Registar
            </button>
          </div>

          <div className="p-8 space-y-6">
            {error && (
              <div className="flex items-center gap-3 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 text-xs font-medium animate-in fade-in zoom-in-95">
                <AlertCircle size={16} className="shrink-0" />
                {error}
              </div>
            )}

            <div className="space-y-3">
              <button 
                onClick={handleGoogleAuth}
                disabled={isLoading}
                className="w-full h-14 border-2 border-slate-100 dark:border-slate-800 rounded-2xl flex items-center justify-center gap-3 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all font-bold text-slate-700 dark:text-slate-200 disabled:opacity-50"
              >
                {isLoading ? <Loader2 className="animate-spin" size={20} /> : <img src="https://www.google.com/favicon.ico" className="w-5 h-5" alt="Google" />}
                {isRegistering ? 'Registar com Google' : 'Entrar com Google'}
              </button>
            </div>

            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100 dark:border-slate-800"></div></div>
              <div className="relative flex justify-center text-[10px] uppercase tracking-widest"><span className="bg-white dark:bg-slate-900 px-4 text-slate-400 font-black">Ou via E-mail</span></div>
            </div>

            <form onSubmit={handleAuth} className="space-y-4">
              {isRegistering && (
                <div className="space-y-1.5 animate-in slide-in-from-top-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Nome Completo</label>
                  <div className="relative">
                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      type="text" 
                      required
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="Seu nome"
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white" 
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-1">E-mail Corporativo</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="ex: nif@empresa.ao"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white" 
                  />
                </div>
              </div>
              
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Senha de Acesso</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="password" 
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white" 
                  />
                </div>
              </div>

              <Button fullWidth size="lg" className="h-14 mt-2" disabled={isLoading}>
                {isLoading ? <Loader2 className="animate-spin mx-auto" size={24} /> : (isRegistering ? 'Criar Minha Conta' : 'Aceder ao Painel')}
              </Button>
            </form>
          </div>
        </div>

        <p className="text-center text-slate-400 text-xs">
          Ao continuar, concorda com os <a href="#" className="text-primary font-bold hover:underline">Termos de Serviço</a> para Angola.
        </p>
      </div>
    </div>
  );
};
