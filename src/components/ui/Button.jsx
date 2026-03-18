import React from 'react';

export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const base = 'inline-flex items-center justify-center px-4 py-2 rounded-lg font-semibold text-sm transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  const variants = {
    primary: 'bg-gradient-to-r from-accent to-accent-light text-white hover:from-accent-hover hover:to-accent shadow-warm-btn hover:shadow-warm-btn-hover hover:-translate-y-px focus:ring-accent',
    secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200 dark:bg-dark-card dark:text-gray-100 dark:hover:bg-gray-700 focus:ring-gray-400',
    ghost: 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-dark-card focus:ring-gray-400',
    danger: 'bg-red-500 text-white hover:bg-red-600 focus:ring-red-500',
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
