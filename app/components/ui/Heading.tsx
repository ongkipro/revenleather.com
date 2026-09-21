import React from 'react';
import {clsx} from 'clsx';
import {twMerge} from 'tailwind-merge';

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'span';
  variant?: 'display' | 'h1' | 'h2' | 'h3' | 'h4' | 'subheading';
}

export const Heading: React.FC<HeadingProps> = ({
  as: Component = 'h2',
  variant = 'h2',
  className,
  children,
  ...props
}) => {
  const variants = {
    display: 'font-display text-4xl sm:text-5xl md:text-6xl tracking-wide leading-[1.08]',
    h1: 'font-serif text-3xl sm:text-4xl md:text-5xl tracking-tight leading-[1.12]',
    h2: 'font-serif text-2xl sm:text-3xl md:text-4xl tracking-tight leading-[1.2]',
    h3: 'font-serif text-xl sm:text-2xl md:text-3xl leading-snug',
    h4: 'font-sans font-semibold text-lg md:text-xl tracking-tight',
    subheading: 'font-mono text-xs uppercase tracking-[0.25em] text-accent-cognac font-medium',
  };

  return (
    <Component
      className={twMerge(clsx('text-text-primary', variants[variant], className))}
      {...props}
    >
      {children}
    </Component>
  );
};
