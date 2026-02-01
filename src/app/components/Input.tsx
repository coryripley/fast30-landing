import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  icon,
  className = '',
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm text-[#A0A0A0] mb-2">{label}</label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A0A0A0]">
            {icon}
          </div>
        )}
        <input
          className={`w-full px-4 py-4 ${
            icon ? 'pl-12' : ''
          } bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg text-white placeholder:text-[#808080] focus:outline-none focus:border-[#FAFF04] transition-colors ${className}`}
          {...props}
        />
      </div>
      {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
    </div>
  );
};

export default Input;
