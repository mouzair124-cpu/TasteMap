import React from 'react';

export default function PageWrapper({ children, className = '' }) {
  return (
    <div className={`max-w-2xl mx-auto px-4 py-6 ${className}`}>
      {children}
    </div>
  );
}
