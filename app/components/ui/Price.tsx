import React from 'react';
import {clsx} from 'clsx';
import {twMerge} from 'tailwind-merge';
import {formatMoney, calculateDiscount} from '~/lib/currency';
import {Badge} from './Badge';

export interface PriceProps extends React.HTMLAttributes<HTMLDivElement> {
  amount: number | string;
  compareAtAmount?: number | string | null;
  currencyCode?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showDiscountBadge?: boolean;
}

export const Price: React.FC<PriceProps> = ({
  amount,
  compareAtAmount,
  currencyCode = 'USD',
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
          'font-sans tabular-nums font-semibold tracking-[-0.015em] text-text-primary',
          sizeStyles[size],
        )}
      >
        {formatMoney(amount, currencyCode)}
      </span>

      {/* Strike-through only for a real markdown (Storefront API returns "0.0" for none). */}
      {discount !== null && compareAtAmount && (
        <span className="font-sans tabular-nums text-text-muted line-through text-xs md:text-sm">
          {formatMoney(compareAtAmount, currencyCode)}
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
