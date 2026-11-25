export type ButtonVersion = 'primary' | 'secondary' | 'danger' | 'delete' | 'custom'
export type ButtonSize = 'sm' | 'md' | 'lg'

const baseStyles = "font-semibold rounded-xl transition-colors duration-200 cursor-pointer flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed";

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

export const buttonClass = (version: ButtonVersion = 'primary', size: ButtonSize = 'md', extra = '') =>
  `${baseStyles} ${colorsV[version]} ${sizes[size]} ${extra}`
