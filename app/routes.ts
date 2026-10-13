import {flatRoutes} from '@react-router/fs-routes';
import {type RouteConfig, route} from '@react-router/dev/routes';
import {hydrogenRoutes} from '@shopify/hydrogen';

// Every storefront route also answers under the optional `/ar` segment
// (Shopify Markets Arabic subfolder on revenleather.com).
export default hydrogenRoutes([
  route('ar?', 'locale-layout.tsx', await flatRoutes()),
]) satisfies RouteConfig;
