import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import {X} from 'lucide-react';
import {clsx} from 'clsx';
import {twMerge} from 'tailwind-merge';

export const Drawer = DialogPrimitive.Root;
export const DrawerTrigger = DialogPrimitive.Trigger;
export const DrawerClose = DialogPrimitive.Close;
export const DrawerPortal = DialogPrimitive.Portal;

export const DrawerOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({className, ...props}, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={twMerge(
      clsx(
        'fixed inset-0 z-50 bg-black/50 backdrop-blur-xs transition-opacity duration-300 data-[state=open]:opacity-100 data-[state=closed]:opacity-0',
        className,
      ),
    )}
    {...props}
  />
));
DrawerOverlay.displayName = 'DrawerOverlay';

export interface DrawerContentProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  side?: 'left' | 'right' | 'bottom' | 'full';
}

export const DrawerContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  DrawerContentProps
>(({side = 'right', className, children, ...props}, ref) => {
  const sideClasses = {
    right:
      'inset-y-0 right-0 h-full w-full max-w-md border-l border-border-subtle data-[state=open]:translate-x-0 data-[state=closed]:translate-x-full',
    left:
      'inset-y-0 left-0 h-full w-full max-w-md border-r border-border-subtle data-[state=open]:translate-x-0 data-[state=closed]:-translate-x-full',
    bottom:
      'inset-x-0 bottom-0 max-h-[85vh] rounded-t-3xl border-t border-border-subtle data-[state=open]:translate-y-0 data-[state=closed]:translate-y-full',
    full:
      'inset-0 h-full w-full h-[100dvh] max-w-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 data-[state=open]:slide-in-from-top-1.5 data-[state=closed]:slide-out-to-top-1.5 duration-250 ease-out',
  };

  return (
    <DrawerPortal>
      <DrawerOverlay />
      <DialogPrimitive.Content
        ref={ref}
        className={twMerge(
          clsx(
            'fixed z-50 bg-surface shadow-2xl transition-transform duration-300 ease-out flex flex-col',
            sideClasses[side],
            className,
          ),
        )}
        {...props}
      >
        {children}
      </DialogPrimitive.Content>
    </DrawerPortal>
  );
});
DrawerContent.displayName = 'DrawerContent';

export const DrawerHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={twMerge(
      clsx(
        'flex items-center justify-between p-5 border-b border-border-subtle bg-surface/80 backdrop-blur-md sticky top-0 z-10',
        className,
      ),
    )}
    {...props}
  />
);
DrawerHeader.displayName = 'DrawerHeader';

export const DrawerTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({className, ...props}, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={twMerge(
      clsx('font-serif text-xl font-medium tracking-tight text-text-primary', className),
    )}
    {...props}
  />
));
DrawerTitle.displayName = 'DrawerTitle';
