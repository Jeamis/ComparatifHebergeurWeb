import React from 'react';
import { ChevronRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'lws-giant';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-bold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variants = {
    // Standard CTA
    primary: "bg-lws-accent hover:bg-orange-500 text-white shadow-md text-sm py-2 px-4 focus:ring-orange-500",
    // Secondary CTA
    secondary: "bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-300 text-sm py-2 px-4 focus:ring-gray-400",
    // LWS Special Giant CTA
    'lws-giant': "bg-lws-accent hover:bg-orange-500 text-white shadow-xl text-lg py-4 px-8 uppercase tracking-wide transform hover:scale-105 transition-transform focus:ring-orange-500 w-full md:w-auto animate-pulse-slow border-b-4 border-orange-700"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
      {variant !== 'secondary' && <ChevronRight className="ml-2 w-5 h-5" />}
    </button>
  );
};
