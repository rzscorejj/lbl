import React from 'react';

/**
 * Button component with variant support.
 * Variants:
 *  - primary: gradient background, white text, shadow.
 *  - secondary: transparent background with border.
 */
export default function Button({
  variant = 'primary',
  className = '',
  children,
  ...rest
}) {
  const baseClasses = 'inline-flex items-center justify-center rounded-xl text-xs font-semibold transition-all duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-primary';

  const variantClasses = {
    primary:
      'bg-gradient-to-r from-primary to-primary-hover text-white shadow-lg shadow-cyan-500/20 hover:scale-105',
    secondary:
      'bg-transparent border border-primary/30 text-primary hover:bg-primary/10',
  }[variant] || variantClasses['primary'];

  return (
    <button className={`${baseClasses} ${variantClasses} ${className}`} {...rest}>
      {children}
    </button>
  );
}
