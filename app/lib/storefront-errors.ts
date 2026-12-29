/**
 * Shopify did not answer properly. 503 asks shoppers and Google to come back; a 404 or an empty
 * page would tell them the product is gone. server.ts adds the matching headers.
 */
export function throwOutage(error: unknown): never {
  console.error('Storefront API error:', error);
  throw new Response('Storefront temporarily unavailable', {status: 503});
}

/**
 * Ends a loader whose resource came back null. storefront.query() returns GraphQL errors instead
 * of throwing, so check them first. It does throw on HTTP failures: add `.catch(throwOutage)`.
 */
export function throwMissing(data: {errors?: unknown} | null | undefined, message: string): never {
  if (data?.errors) throwOutage(data.errors);
  throw new Response(message, {status: 404});
}
