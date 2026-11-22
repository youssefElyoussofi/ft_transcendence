import type React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  version?: 'primary' | 'secondary' | 'danger' | 'delete' | 'custom';
  v_size?: 'sm' | 'md' | 'lg';
  busy?: boolean;
}

export default function Button({ 
  children,
  version = 'primary', 
  v_size = 'md', 
  className = '',
  busy = false,
  type = 'button',
  disabled,
  ...rest
}: ButtonProps) {
  
const baseStyles = "font-semibold rounded-xl transition-colors duration-200 cursor-pointer flex items-center justify-center whitespace-nowrap shrink-0";
  const colorsV = {
    primary: "bg-brand-600 text-white shadow-lg shadow-brand-600/40 hover:bg-brand-700",
    secondary: "bg-white border text-slate-800  border-slate-200 hover:bg-brand-50",
    danger: "bg-red-600 text-white hover:bg-red-700",
    delete : "bg-surface-2 text-brand-600 border  border-slate-200 hover:bg-brand-100",
    custom : "bg-surface-2 border  border-slate-200 hover:bg-brand-50"
  };

  const sizes = {
    sm: "py-1.5 px-4 text-sm",
    md: "py-1.5 md:py-3 px-4 md:px-8 md:text-base",
    lg: "py-4 px-10 text-lg"
  };

  return (
    <button type={type} disabled={disabled || busy} aria-busy={busy}
      className={`${baseStyles} ${colorsV[version]} ${sizes[v_size]} ${className} `} {...rest}>
        { busy ? '…' : children}
    </button>
  );
}