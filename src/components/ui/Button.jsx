// src/components/ui/Button.jsx
import React from 'react';

export default function Button({ children, onClick, className = '', variant = 'primary', ...rest }) {
  const base = 'px-4 py-2 rounded shadow-sm';
  const style = variant === 'primary' ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-100 hover:bg-gray-200';
  return (
    <button onClick={onClick} className={`${base} ${style} ${className}`} {...rest}>
      {children}
    </button>
  );
}
