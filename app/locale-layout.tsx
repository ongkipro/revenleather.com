import {Outlet} from 'react-router';

/**
 * Pathless-in-effect parent for the optional `/ar` market segment
 * (revenleather.com/ar/...), matching the Shopify Markets Arabic subfolder.
 */
export default function LocaleLayout() {
  return <Outlet />;
}
