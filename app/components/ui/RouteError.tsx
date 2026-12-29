import {isRouteErrorResponse, useLocation, useRouteError, useRouteLoaderData} from 'react-router';
import {isArabicPath, isIndonesiaHost} from '~/lib/i18n';
import {getUiStrings} from '~/lib/ui-strings';

/** Shared error screen: inside the page layout for route errors, standalone for root errors. */
export function RouteError() {
  const error = useRouteError();
  const {pathname} = useLocation();
  const root = useRouteLoaderData('root') as {locale?: {language?: string}} | undefined;
  const isNotFound = isRouteErrorResponse(error) && error.status === 404;
  if (!isNotFound) console.error(error);

  // Root loader data may be missing here, so fall back to the URL.
  const arabic = isArabicPath(pathname);
  const indonesian = typeof window !== 'undefined' && isIndonesiaHost(window.location.hostname);
  const ui = getUiStrings(root?.locale?.language || (arabic ? 'AR' : indonesian ? 'ID' : 'EN'));
  const title = isNotFound ? ui.notFoundTitle : ui.errorTitle;

  return (
    <div className="min-h-[70vh] bg-canvas flex flex-col items-center justify-center p-6 text-center">
      <title>{`${title} - Reven Leather`}</title>
      <div className="w-16 h-16 rounded-none bg-surface-elevated border border-border-subtle flex items-center justify-center mb-6 text-accent-cognac font-serif text-2xl font-semibold" aria-hidden="true">
        RL
      </div>
      <h1 className="font-serif text-4xl text-text-primary mb-3">{title}</h1>
      {/* Never render raw error messages to shoppers; they are logged above. */}
      <p className="text-text-secondary max-w-md mb-8 leading-relaxed text-base">
        {isNotFound ? ui.notFoundBody : ui.errorBody}
      </p>
      <a
        href={arabic ? '/ar' : '/'}
        className="inline-flex items-center justify-center px-6 py-3 rounded-none font-sans font-medium uppercase tracking-[0.16em] text-xs bg-accent-cognac text-white hover:bg-[#783915] transition-colors shadow-xs"
      >
        {ui.returnHome}
      </a>
    </div>
  );
}
