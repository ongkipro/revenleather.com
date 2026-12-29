import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import {X} from 'lucide-react';
import {clsx} from 'clsx';
import {twMerge} from 'tailwind-merge';
import {useUi} from '~/lib/ui-strings';

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogPortal = DialogPrimitive.Portal;
export const DialogClose = DialogPrimitive.Close;

/**
 * Returns focus to whatever opened the dialog. Radix only does that for its own Trigger, which
 * the cart, search, menu and photo zoom do not have. Safari does not focus a tapped button;
 * then there is nothing to return to and Radix decides.
 */
export function useReturnFocus() {
  const opener = React.useRef<HTMLElement | null>(null);
  return {
    onOpenAutoFocus: () => {
      opener.current = document.activeElement as HTMLElement | null;
    },
    onCloseAutoFocus: (event: Event) => {
      if (!opener.current || opener.current === document.body) return;
      event.preventDefault();
      opener.current.focus({preventScroll: true});
    },
  };
}

export const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({className, ...props}, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={twMerge(
      clsx('atelier-overlay fixed inset-0 z-50 bg-[#120F0D]/60', className),
    )}
    {...props}
  />
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

export const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({className, children, ...props}, ref) => {
  const closeLabel = useUi().close;
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        ref={ref}
        className={twMerge(
          clsx(
            'atelier-dialog-centered fixed left-1/2 top-1/2 z-50 grid w-full max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 bg-canvas text-text-primary p-6 shadow-[0_24px_64px_rgba(18,15,13,0.28)] rounded-none border border-border-subtle outline-none',
            className,
          ),
        )}
        {...props}
      >
        {children}
        <DialogPrimitive.Close className="absolute end-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-none text-text-muted hover:text-text-primary hover:bg-surface-elevated transition-colors outline-none focus-visible:ring-1 focus-visible:ring-accent-cognac cursor-pointer">
          <X className="h-5 w-5" />
          <span className="sr-only">{closeLabel}</span>
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPortal>
  );
});
DialogContent.displayName = DialogPrimitive.Content.displayName;

export const DialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={twMerge(
      clsx('flex flex-col space-y-1.5 text-center sm:text-start', className),
    )}
    {...props}
  />
);
DialogHeader.displayName = 'DialogHeader';

export const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({className, ...props}, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={twMerge(
      clsx('font-serif text-2xl font-normal tracking-[-0.015em] text-text-primary', className),
    )}
    {...props}
  />
));
DialogTitle.displayName = DialogPrimitive.Title.displayName;

export const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({className, ...props}, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={twMerge(clsx('text-sm text-text-secondary leading-relaxed', className))}
    {...props}
  />
));
DialogDescription.displayName = DialogPrimitive.Description.displayName;
