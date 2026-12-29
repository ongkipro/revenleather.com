import {data} from 'react-router';

/** Shape shared by Hydrogen cart mutation results; kept structural so checks run in plain Node. */
interface CartResult {
  cart?: {id: string} | null;
  userErrors?: Array<{message?: string; field?: string[] | null}> | null;
}

/**
 * Accepts the cart Shopify creates when the cookie points to an expired one. cartLinesAdd
 * then returns a new cart that already holds the lines, plus a `cartId` userError ("The
 * specified cart does not exist."). The add worked: treating it as a failure makes the
 * shopper tap again and doubles the quantity. Any other error is kept.
 */
export function acceptReplacementCart<R extends CartResult>(result: R): R {
  if (!result?.cart?.id || !result.userErrors?.length) return result;
  return {...result, userErrors: result.userErrors.filter((e) => e.field?.[0] !== 'cartId')};
}

/** True when a cart action response means the shopper's change was not (fully) applied. */
export function hasCartError(
  data?: {error?: unknown; success?: boolean; userErrors?: unknown[] | null} | null,
): boolean {
  return Boolean(data && (data.error || data.success === false || data.userErrors?.length));
}

const FAILED = {cart: null, success: false};
let lastChange: Promise<unknown> = Promise.resolve();

/** Answer to the newest cart change sent from this page. */
export const lastCartChange = () => lastChange;

/**
 * clientAction for cart changes. Sends them one at a time: Shopify can lose one of two changes
 * that reach the same cart together (a note saved by the tap on "+").
 *
 * React Router sends a dropped connection or a Shopify outage to the error screen, which
 * replaces the page and loses the shopper's choices. Answer like a rejected change instead, so
 * the notice shows.
 */
export async function cartClientAction({serverAction}: {serverAction: () => Promise<unknown>}) {
  const change = lastChange.then(() => serverAction());
  lastChange = change.catch(() => FAILED);
  try {
    return await change;
  } catch (error) {
    if (error instanceof Response) throw error; // a redirect
    return data(FAILED, {status: 503});
  }
}
