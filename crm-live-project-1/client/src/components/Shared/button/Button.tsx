import React, { type ButtonHTMLAttributes, type ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'indigobg' | 'whitebg';
  size?: 'sm' | 'md' | 'lg';
}
const variantClasses: Record<NonNullable<ButtonProps['variant']>, string> = {
  indigobg: 'bg-[#6436e2] text-white hover:bg-indigo-700 font-medium h-[35px]',
  whitebg:
    'border border-gray-400 text-gray-800 hover:bg-gray-100 font-medium h-[35px] ',
};
const sizeClasses: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'text-sm px-3 py-1',
  md: 'text-base px-4 py-2',
  lg: 'text-lg px-5 py-3',
};

function Button({
  children,
  className,
  variant = 'indigobg',
  size = 'md',
  ...props
}: ButtonProps) {
  const base =
    'rounded transition duration-200 text-center flex items-center justify-center';
  const merged = twMerge(
    base,
    variantClasses[variant],
    sizeClasses[size],
    className,
  );
  return (
    <button {...props} className={merged}>
      {children}
    </button>
  );
}

export default Button;
