import React from 'react';
import {clsx} from 'clsx';
import {twMerge} from 'tailwind-merge';

export interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  as?: 'p' | 'span' | 'div';
  variant?: 'lead' | 'body' | 'small' | 'caption' | 'spec';
  color?: 'primary' | 'secondary' | 'muted' | 'inverse' | 'cognac';
}

export const Text: React.FC<TextProps> = ({
  as: Component = 'p',
  variant = 'body',
  color = 'secondary',
  className,
  children,
  ...props
}) => {
  const variants = {
    lead: 'text-base sm:text-lg leading-relaxed',
    body: 'text-sm sm:text-base leading-relaxed',
    small: 'text-xs sm:text-sm leading-normal',
    caption: 'text-[11px] leading-tight tracking-wide',
    spec: 'text-xs font-mono tracking-tight',
  };

  const colors = {
    primary: 'text-text-primary',
    secondary: 'text-text-secondary',
    muted: 'text-text-muted',
    inverse: 'text-text-inverse',
    cognac: 'text-accent-cognac',
  };

  return (
    <Component
      className={twMerge(clsx(variants[variant], colors[color], className))}
      {...props}
    >
      {children}
    </Component>
  );
};
