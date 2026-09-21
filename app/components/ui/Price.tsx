import React from 'react';
import {clsx} from 'clsx';
import {twMerge} from 'tailwind-merge';
import {formatIDR, calculateDiscount} from '~/lib/currency';
import {Badge} from './Badge';

export interface PriceProps extends React.HTMLAttributes<HTMLDivElement> {
  amount: number | string;
  compareAtAmount?: number | string | null;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showDiscountBadge?: boolean;
}

export const Price: React.FC<PriceProps> = ({
  amount,
  compareAtAmount,
  size = 'md',
  showDiscountBadge = true,
  className,
  ...props
}) => {
  const discount = calculateDiscount(amount, compareAtAmount);

  const sizeStyles = {
    sm: 'text-xs',
    md: 'text-sm md:text-base',
    lg: 'text-lg md:text-xl',
    xl: 'text-2xl md:text-3xl',
  };

  return (
    <div
      className={twMerge(clsx('inline-flex items-center gap-2 flex-wrap', className))}
      {...props}
    >
      <span
        className={clsx(
          'font-mono font-semibold tracking-tight text-text-primary',
          sizeStyles[size],
        )}
      >
        {formatIDR(amount)}
      </span>

      {compareAtAmount && (
        <span className="font-mono text-text-muted line-through text-xs md:text-sm">
          {formatIDR(compareAtAmount)}
        </span>
      )}

      {showDiscountBadge && discount !== null && (
        <Badge variant="saddle" size="sm">
          -{discount}%
        </Badge>
      )}
    </div>
  );
};
