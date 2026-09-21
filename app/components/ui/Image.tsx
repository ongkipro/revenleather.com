import React from 'react';
import {Image as HydrogenImage} from '@shopify/hydrogen';
import {clsx} from 'clsx';
import {twMerge} from 'tailwind-merge';

type HydrogenImageComponentProps = React.ComponentProps<typeof HydrogenImage>;

export interface ImageProps extends Omit<HydrogenImageComponentProps, 'data'> {
  data?: any;
  aspectRatio?: '3:4' | '16:9' | '1:1' | '4:3' | 'auto';
  zoomOnHover?: boolean;
  containerClassName?: string;
}

export const Image: React.FC<ImageProps> = ({
  data,
  aspectRatio = '3:4',
  zoomOnHover = false,
  containerClassName,
  className,
  loading = 'lazy',
  sizes = '(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw',
  alt,
  ...props
}) => {
  const aspectClasses = {
    '3:4': 'aspect-[3/4]',
    '16:9': 'aspect-[16/9]',
    '1:1': 'aspect-square',
    '4:3': 'aspect-[4/3]',
    auto: '',
  };

  const imageElement = data ? (
    <HydrogenImage
      data={data}
      loading={loading}
      sizes={sizes}
      className={twMerge(
        clsx(
          'w-full h-full object-cover object-center transition-transform duration-700 ease-out',
          zoomOnHover && 'group-hover:scale-105',
          className,
        ),
      )}
      {...props}
    />
  ) : (
    <img
      loading={loading}
      sizes={sizes}
      alt={alt || 'Reven Leather Product'}
      className={twMerge(
        clsx(
          'w-full h-full object-cover object-center transition-transform duration-700 ease-out',
          zoomOnHover && 'group-hover:scale-105',
          className,
        ),
      )}
      {...(props as any)}
    />
  );

  return (
    <div
      className={twMerge(
        clsx(
          'relative overflow-hidden bg-surface-elevated',
          aspectClasses[aspectRatio],
          containerClassName,
        ),
      )}
    >
      {imageElement}
    </div>
  );
};
