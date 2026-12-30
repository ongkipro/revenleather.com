import * as React from 'react';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import {clsx} from 'clsx';
import {twMerge} from 'tailwind-merge';

export const Accordion = AccordionPrimitive.Root;

export const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({className, ...props}, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={twMerge(clsx('border-b border-border-subtle py-1', className))}
    {...props}
  />
));
AccordionItem.displayName = 'AccordionItem';

export const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({className, children, ...props}, ref) => (
  <AccordionPrimitive.Header asChild>
    <h2 className="flex">
      <AccordionPrimitive.Trigger
        ref={ref}
        className={twMerge(
          clsx(
            'flex flex-1 items-center justify-between py-4 font-sans font-medium text-sm text-text-primary transition-colors hover:text-accent-cognac text-start cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-accent-cognac rounded-none [&[data-state=open]_.acc-plus]:hidden [&[data-state=closed]_.acc-minus]:hidden',
            className,
          ),
        )}
        {...props}
      >
        {children}
        <span
          aria-hidden="true"
          className="ms-3 text-base leading-none font-sans font-normal text-text-muted shrink-0 select-none"
        >
          <span className="acc-plus">+</span>
          <span className="acc-minus">−</span>
        </span>
      </AccordionPrimitive.Trigger>
    </h2>
  </AccordionPrimitive.Header>
));
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName;

export const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({className, children, ...props}, ref) => (
  // Closed panels stay in the HTML (hidden), so search engines and AI readers get the whole text.
  <AccordionPrimitive.Content
    ref={ref}
    forceMount
    className={twMerge(
      clsx(
        'overflow-hidden text-sm text-text-secondary leading-relaxed data-[state=closed]:hidden data-[state=open]:animate-accordion-down pb-4 pt-1',
        className,
      ),
    )}
    {...props}
  >
    {children}
  </AccordionPrimitive.Content>
));
AccordionContent.displayName = AccordionPrimitive.Content.displayName;
