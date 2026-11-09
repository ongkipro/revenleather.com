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
  'inline-flex items-center justify-center font-mono uppercase tracking-[0.2em] text-xs rounded-none transition-all duration-300 select-none outline-none focus-visible:ring-1 focus-visible:ring-accent-cognac disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] cursor-pointer';

export const buttonVariants = {
  primary:
    'bg-[#1C1917] text-white hover:bg-accent-cognac transition-colors',
  secondary:
    'bg-[#FAF8F5] text-text-primary border border-[#DCD5C8] hover:border-[#1C1917] transition-colors',
  outline:
    'border border-[#1C1917] bg-transparent text-[#1C1917] hover:bg-[#1C1917] hover:text-[#FAF8F5] transition-all duration-300',
  ghost:
    'bg-transparent text-text-secondary hover:text-text-primary hover:bg-black/5 transition-colors',
  dark:
    'bg-[#0E0C0A] text-white hover:bg-accent-cognac border border-white/15 transition-colors',
  brass:
    'bg-[#C29B4A] text-[#1C1917] hover:bg-[#D4AC5B] font-medium transition-colors',
};

export const buttonSizes = {
  sm: 'text-[11px] px-3.5 py-2 h-9 gap-1.5',
  md: 'text-xs px-6 py-3 h-11 gap-2',
  lg: 'text-xs sm:text-sm px-8 py-3.5 h-12 gap-2.5',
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
              className="animate-spin h-4 w-4 text-current shrink-0"
              aria-hidden="true"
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
            {size !== 'icon' && children}
          </span>
        ) : (
          children
        )}
      </button>
    );
  },
);

Button.displayName = 'Button';
