import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import {clsx} from 'clsx';
import {twMerge} from 'tailwind-merge';
import {useReturnFocus} from './Dialog';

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
      clsx('atelier-overlay fixed inset-0 z-50 bg-[#120F0D]/60 touch-none', className),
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
  const returnFocus = useReturnFocus();
  const sideClasses = {
    right:
      'atelier-drawer-right inset-y-0 right-0 h-[100dvh] w-full max-w-md border-l border-border-subtle',
    left:
      'atelier-drawer-left inset-y-0 left-0 h-[100dvh] w-full max-w-md border-r border-border-subtle',
    bottom:
      'atelier-drawer-bottom inset-x-0 bottom-0 max-h-[88dvh] rounded-none border-t border-border-subtle',
    full:
      'atelier-overlay inset-0 h-[100dvh] w-full max-w-none',
  };

  return (
    <DrawerPortal>
      <DrawerOverlay />
      <DialogPrimitive.Content
        ref={ref}
        className={twMerge(
          clsx(
            'fixed z-50 bg-canvas text-text-primary shadow-[0_24px_64px_rgba(18,15,13,0.28)] flex flex-col outline-none will-change-transform',
            sideClasses[side],
            className,
          ),
        )}
        {...returnFocus}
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
        'flex items-center justify-between px-5 sm:px-6 h-16 border-b border-border-subtle bg-canvas sticky top-0 z-10 shrink-0',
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
      clsx('font-serif text-xl font-normal tracking-[-0.015em] text-text-primary', className),
    )}
    {...props}
  />
));
DrawerTitle.displayName = 'DrawerTitle';
