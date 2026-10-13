import {forwardRef} from 'react';
import {Link as RRLink, useLocation, type LinkProps} from 'react-router';

const AR_PREFIX = /^\/ar(?=\/|$)/;
const UNPREFIXED = /^\/(ar|api|account)(?=\/|$)|^\/\//;

/** Prefixes an absolute in-app path with `/ar` when the current page is in the Arabic market path. */
export function localizePath(to: string, pathname: string): string {
  if (!AR_PREFIX.test(pathname) || !to.startsWith('/') || UNPREFIXED.test(to)) return to;
  return to === '/' ? '/ar' : `/ar${to}`;
}

/** Drop-in replacement for react-router `Link` that keeps visitors inside `/ar`. */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link({to, ...rest}, ref) {
  const {pathname} = useLocation();
  return <RRLink ref={ref} to={typeof to === 'string' ? localizePath(to, pathname) : to} {...rest} />;
});
