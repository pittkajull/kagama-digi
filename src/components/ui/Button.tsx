import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'dark';
};

export function Button({ children, variant = 'primary', className = '', ...props }: ButtonProps) {
  const styles = {
    primary: 'bg-brand-primary text-white hover:bg-ink',
    secondary: 'border border-brand-primary text-brand-primary hover:bg-surface-soft',
    dark: 'bg-ink text-white hover:bg-brand-primary',
  };

  return (
    <button
      className={`rounded-full px-6 py-3 font-heading text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent/60 disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
