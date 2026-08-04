import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'dark';
  as?: 'button' | 'link';
  to?: LinkProps['to'];
};

export function Button({
  children,
  variant = 'primary',
  className = '',
  as = 'button',
  to,
  ...props
}: ButtonProps) {
  const styles = {
    primary: 'bg-brand-primary text-white hover:bg-ink',
    secondary: 'border border-brand-primary text-brand-primary hover:bg-surface-soft',
    dark: 'bg-ink text-white hover:bg-brand-primary',
  };

  const classes = `inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 font-heading text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent/60 disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${className}`;

  if (as === 'link' && to) {
    return (
      <Link className={classes} to={to}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
