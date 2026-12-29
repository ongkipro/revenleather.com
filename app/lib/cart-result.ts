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
