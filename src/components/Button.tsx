import React, { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
  type?: 'button' | 'submit';
  style?: React.CSSProperties;
}

export function Button({ children, onClick, variant = 'primary', className = '', type = 'button', style }: ButtonProps) {
  const baseStyles = 'px-5 py-2.5 rounded-lg font-semibold transition-all duration-200 ease-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0B1F33] whitespace-nowrap flex-shrink-0';

  const variantStyles = {
    primary: 'bg-[#0B1F33] text-white hover:bg-[#081529] active:bg-[#050D1A] focus:ring-navy-600',
    secondary: 'bg-white text-[#0B1F33] border border-[#D9E2EC] hover:bg-[#F7F9FC] hover:border-[#113A63] active:bg-[#F0F4F8]'
  };

  return (
    <button
      type={type}
      onClick={onClick}
      style={style}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
