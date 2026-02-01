import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  fullWidth = false,
  children,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'px-6 py-4 rounded-lg transition-all duration-200 font-medium';
  
  const variantStyles = {
    primary: 'bg-[#FAFF04] text-black hover:bg-[#E0E600]',
    secondary: 'bg-[#1A1A1A] text-white border border-[#2A2A2A] hover:bg-[#2A2A2A]',
    outline: 'bg-transparent text-white border border-[#FAFF04] hover:bg-[#FAFF04] hover:text-black',
  };
  
  const disabledStyles = 'opacity-40 cursor-not-allowed hover:bg-[#FAFF04]';
  
  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${
        fullWidth ? 'w-full' : ''
      } ${disabled ? disabledStyles : ''} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;