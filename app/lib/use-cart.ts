import {useEffect, useRef, useState} from 'react';
import {useFetcher, useLocation} from 'react-router';
import {localizePath} from '~/components/ui/LocaleLink';
import {hasCartError, lastCartChange} from '~/lib/cart-result';
import type {CartApiQueryFragment} from 'storefrontapi.generated';

type Cart = CartApiQueryFragment;
type CartResponse = {cart?: Cart | null; userErrors?: unknown[]; error?: string; success?: boolean};

/** Tells the header, the drawer and /cart about a change Shopify accepted. */
export function announceCart(cart: Cart) {
  window.dispatchEvent(new CustomEvent('cart-updated', {detail: {cart}}));
}

/**
 * The newest cart wins: loader data, or a change announced anywhere on the page.
 * From the loader, `null` means there is no cart and `undefined` that it could not be read.
 */
export function useLatestCart(loaded: Cart | null | undefined): Cart | null {
  const [cart, setCart] = useState<Cart | null>(loaded ?? null);
  useEffect(() => {
    if (loaded !== undefined) setCart(loaded);
  }, [loaded]);
  useEffect(() => {
    const onUpdate = (event: Event) => setCart((event as CustomEvent<{cart: Cart}>).detail.cart);
    window.addEventListener('cart-updated', onUpdate);
    return () => window.removeEventListener('cart-updated', onUpdate);
  }, []);
  return cart;
}

/** Cart changes made in the drawer and on /cart. */
export function useCartActions() {
  const action = localizePath('/cart', useLocation().pathname);
  const lines = useFetcher<CartResponse>();
  // The note has its own fetcher: tapping "+" right after typing sends both at once, and a
  // second submit on one fetcher cancels the first.
  const note = useFetcher<CartResponse>();
  const pendingNote = useRef<Promise<unknown> | null>(null);
  const noteLost = useRef(false);
  const [dismissed, setDismissed] = useState<unknown[]>([]);

  const dismissErrors = () => {
    noteLost.current = false;
    setDismissed([lines.data, note.data]);
  };
  const failed = (fetcher: typeof lines) =>
    fetcher.state !== 'submitting' && hasCartError(fetcher.data) && !dismissed.includes(fetcher.data);

  useEffect(() => {
    if (lines.data?.cart) announceCart(lines.data.cart);
  }, [lines.data]);

  // A later change that worked, made anywhere, outdates the error shown here.
  useEffect(() => {
    const onUpdate = (event: Event) => {
      if ((event as CustomEvent<{cart: Cart}>).detail.cart !== lines.data?.cart) dismissErrors();
    };
    window.addEventListener('cart-updated', onUpdate);
    return () => window.removeEventListener('cart-updated', onUpdate);
  }, [lines.data, note.data]);

  const submit = (fields: Record<string, string>) => {
    void lines.submit(fields, {action, method: 'POST'});
  };

  return {
    isMutating: lines.state === 'submitting',
    hasError: failed(lines) || failed(note),
    dismissErrors,
    updateQuantity: (id: string, quantity: number) =>
      submit({action: 'LinesUpdate', lines: JSON.stringify([{id, quantity}])}),
    removeLine: (id: string) => submit({action: 'LinesRemove', lineIds: JSON.stringify([id])}),
    addVariant: (merchandiseId: string) =>
      submit({action: 'LinesAdd', lines: JSON.stringify([{merchandiseId, quantity: 1}])}),
    saveNote: async (text: string) => {
      const request = note
        .submit({action: 'UpdateNote', note: text}, {action, method: 'POST'})
        .then(lastCartChange);
      pendingNote.current = request;
      noteLost.current = hasCartError((await request) as CartResponse);
    },
    isSavingNote: note.state === 'submitting',
    noteFailed: hasCartError(note.data),
    /**
     * Waits for a note that is still being saved. False when it was not saved: the notice shows,
     * and the next tap on checkout leaves without the note.
     */
    noteSettled: async () => {
      await pendingNote.current;
      const lost = noteLost.current;
      noteLost.current = false;
      return !lost;
    },
  };
}
