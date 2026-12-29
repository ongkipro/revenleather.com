import {Outlet} from 'react-router';
import {RouteError} from '~/components/ui/RouteError';

/**
 * Pathless-in-effect parent for the optional `/ar` market segment
 * (revenleather.com/ar/...), matching the Shopify Markets Arabic subfolder.
 */
export default function LocaleLayout() {
  return <Outlet />;
}

/** Catches route errors here so 404s keep the header, navigation and cart. */
export const ErrorBoundary = RouteError;
