import * as React from 'react';
import * as SliderPrimitive from '@radix-ui/react-slider';
import {clsx} from 'clsx';
import {twMerge} from 'tailwind-merge';

export const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({className, ...props}, ref) => (
  <SliderPrimitive.Root
    ref={ref}
    className={twMerge(
      clsx(
        'relative flex w-full touch-none select-none items-center py-4',
        className,
      ),
    )}
    {...props}
  >
    <SliderPrimitive.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-border-subtle">
      <SliderPrimitive.Range className="absolute h-full bg-accent-cognac" />
    </SliderPrimitive.Track>
    <SliderPrimitive.Thumb className="block h-5 w-5 rounded-full border-2 border-accent-cognac bg-white shadow-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cognac disabled:pointer-events-none disabled:opacity-50 cursor-grab active:cursor-grabbing" />
    {((props.value && props.value.length > 1) || (props.defaultValue && props.defaultValue.length > 1)) && (
      <SliderPrimitive.Thumb className="block h-5 w-5 rounded-full border-2 border-accent-cognac bg-white shadow-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cognac disabled:pointer-events-none disabled:opacity-50 cursor-grab active:cursor-grabbing" />
    )}
  </SliderPrimitive.Root>
));
Slider.displayName = SliderPrimitive.Root.displayName;
