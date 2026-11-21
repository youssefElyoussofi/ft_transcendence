import type { HTMLAttributes } from "react";
import type React from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement>
{
    children : React.ReactNode;
    version? : "default" | "bordered" | "feature" | "custom";
}
export default function Card({children, version = 'default', className='', ...rest}: CardProps)
{
  const baseStyles = "rounded-3xl transition-all duration-300 relative";
  const variants = {
    default: "bg-white shadow-sm border border-slate-100",
    bordered: "bg-white border-2 border-slate-300 shadow-none",
    feature: "bg-slate-100 border border-slate-200 shadow-sm",
    custom: ""
  };
  return (
    <div
      className={`${baseStyles} ${variants[version]} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
