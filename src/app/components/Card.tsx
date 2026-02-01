import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'dark';
}

const Card: React.FC<CardProps> = ({
  children,
  className = '',
  variant = 'default',
}) => {
  const bgColor = variant === 'default' ? 'bg-[#1A1A1A]' : 'bg-[#141414]';
  
  return (
    <div
      className={`${bgColor} border border-[#2A2A2A] rounded-2xl py-[11px] px-6 ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;