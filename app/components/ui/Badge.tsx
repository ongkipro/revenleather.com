import React from 'react';
import {clsx} from 'clsx';
import {twMerge} from 'tailwind-merge';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'cognac' | 'saddle' | 'brass' | 'success' | 'warning' | 'outline';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = 'default',
  size = 'md',
  children,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center font-medium rounded-full tracking-wide transition-colors';

  const variants = {
    default: 'bg-surface-elevated text-text-primary border border-border-subtle',
    cognac: 'bg-accent-cognac/10 text-accent-cognac border border-accent-cognac/20',
    saddle: 'bg-accent-saddle/15 text-accent-saddle border border-accent-saddle/25',
    brass: 'bg-accent-brass/20 text-[#84672D] border border-accent-brass/30',
    success: 'bg-status-success/10 text-status-success border border-status-success/20',
    warning: 'bg-status-warning/10 text-status-warning border border-status-warning/20',
    outline: 'border border-border-strong text-text-secondary',
  };

  const sizes = {
    sm: 'text-[11px] px-2.5 py-0.5 font-mono',
    md: 'text-xs px-3 py-1',
  };

  return (
    <span
      className={twMerge(clsx(baseStyles, variants[variant], sizes[size], className))}
      {...props}
    >
      {children}
    </span>
  );
};
