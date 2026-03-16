import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function Card({ children, className = '', ...props }: CardProps) {
  return (
    <div 
      className={`bg-card stardew-border p-6 rounded-sm transition-all duration-300 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
