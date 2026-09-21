import React, {forwardRef} from 'react';
import {clsx} from 'clsx';
import {twMerge} from 'tailwind-merge';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'dark' | 'brass';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
  asChild?: boolean;
}

export const baseButtonStyles =
  'inline-flex items-center justify-center font-medium rounded-full transition-all duration-200 select-none outline-none focus-visible:ring-2 focus-visible:ring-accent-cognac focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] cursor-pointer';

export const buttonVariants = {
  primary:
    'bg-accent-cognac text-white hover:bg-accent-cognac/90 shadow-sm hover:shadow active:bg-accent-cognac/95',
  secondary:
    'bg-surface text-text-primary border border-border-strong hover:bg-surface-elevated active:bg-border-subtle',
  outline:
    'border border-border-subtle bg-transparent text-text-primary hover:border-accent-cognac hover:text-accent-cognac',
  ghost:
    'bg-transparent text-text-secondary hover:text-text-primary hover:bg-surface-elevated',
  dark:
    'bg-surface-dark text-text-inverse hover:bg-surface-dark-card border border-border-subtle/20',
  brass:
    'bg-accent-brass text-text-primary hover:bg-accent-brass/90 font-semibold shadow-sm',
};

export const buttonSizes = {
  sm: 'text-xs px-3.5 py-1.5 h-8 gap-1.5',
  md: 'text-sm px-5 py-2.5 h-11 gap-2',
  lg: 'text-base px-7 py-3.5 h-13 gap-2.5',
  icon: 'h-10 w-10 p-0',
};

export function getButtonClassName({
  variant = 'primary',
  size = 'md',
  className,
}: {
  variant?: keyof typeof buttonVariants;
  size?: keyof typeof buttonSizes;
  className?: string;
} = {}) {
  return twMerge(clsx(baseButtonStyles, buttonVariants[variant], buttonSizes[size], className));
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      asChild = false,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    const combinedClassName = getButtonClassName({variant, size, className});

    if (asChild && React.isValidElement(children)) {
      const child = children as React.ReactElement<{className?: string}>;
      return React.cloneElement(child, {
        className: twMerge(combinedClassName, child.props.className),
      });
    }

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={combinedClassName}
        {...props}
      >
        {isLoading ? (
          <span className="inline-flex items-center gap-2">
            <svg
              className="animate-spin h-4 w-4 text-current"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>Memproses...</span>
          </span>
        ) : (
          children
        )}
      </button>
    );
  },
);

Button.displayName = 'Button';
