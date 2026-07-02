import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = '', hover = false }: CardProps) {
  const hoverClass = hover ? 'card-hover' : '';

  return (
    <div className={`bg-white rounded-lg border border-[#D9E2EC] p-8 shadow-premium ${hoverClass} ${className}`}>
      {children}
    </div>
  );
}
