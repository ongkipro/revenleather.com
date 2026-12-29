/**
 * Ends a loader whose resource came back null. storefront.query() returns GraphQL errors
 * instead of throwing, so a Shopify outage looks like a missing product: answer 503 then,
 * because a 404 tells shoppers and Google that the page is gone.
 */
export function throwMissing(data: {errors?: unknown} | null | undefined, message: string): never {
  if (data?.errors) {
    console.error('Storefront API error:', data.errors);
    throw new Response('Storefront temporarily unavailable', {
      status: 503,
      headers: {'Retry-After': '60', 'Cache-Control': 'no-store'},
    });
  }
  throw new Response(message, {status: 404});
}
