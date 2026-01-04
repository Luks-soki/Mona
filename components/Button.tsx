
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const variants = {
    primary: 'bg-[#0055FF] text-white hover:bg-blue-600 shadow-lg shadow-blue-500/30',
    secondary: 'bg-[#00AA88] text-white hover:bg-emerald-600 shadow-lg shadow-emerald-500/30',
    outline: 'border-2 border-slate-200 text-slate-700 hover:bg-slate-50',
    ghost: 'text-slate-600 hover:bg-slate-100'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm font-medium',
    lg: 'px-8 py-4 text-base font-semibold'
  };

  return (
    <button 
      className={`rounded-xl transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none 
      ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
