import type React from "react";
import { buttonClass, type ButtonVersion,  type ButtonSize} from './buttonStyles'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  version?: ButtonVersion;
  v_size?: ButtonSize;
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


  return (
    <button type={type} disabled={disabled || busy} aria-busy={busy}
      className={buttonClass(version, v_size, className)} {...rest}>
        { busy ? '…' : children}
    </button>
  );
}