import type {ActionFunctionArgs} from 'react-router';
import {redirect} from 'react-router';
import {
  COUNTRY_REGEX,
  LANGUAGE_REGEX,
  getDefaultLanguageForCountry,
  type LanguageCode,
} from '~/lib/i18n';

export async function action({request, context}: ActionFunctionArgs) {
  const {session, cart} = context;
  const formData = await request.formData();
  const country = (formData.get('country') as string)?.toUpperCase();
  const language = (formData.get('language') as string)?.toUpperCase() as LanguageCode | undefined;
  const returnTo = (formData.get('returnTo') as string) || '/';

  let resolvedCountry = country;
  if (language && LANGUAGE_REGEX.test(language)) {
    session.set('language', language);

    // If no explicit country was passed, align country to the native market for that language
    const currentSessionCountry = (session.get('country') as string)?.toUpperCase();
    if (!resolvedCountry) {
      if (language === 'ID' && currentSessionCountry !== 'ID') {
        resolvedCountry = 'ID';
      } else if (language === 'AR' && currentSessionCountry === 'ID') {
        // Arabic is not served on revenleather.id; otherwise Arabic keeps the buyer's own currency
        resolvedCountry = 'AE';
      } else if (language === 'EN' && currentSessionCountry === 'ID') {
        resolvedCountry = 'US';
      }
    }
  }

  if (resolvedCountry && COUNTRY_REGEX.test(resolvedCountry)) {
    session.set('country', resolvedCountry);

    // Sync buyer identity on existing cart if present
    try {
      const existingCart = await cart.get();
      if (existingCart?.id) {
        await cart.updateBuyerIdentity({countryCode: resolvedCountry as any});
      }
    } catch (err) {
      console.error('Failed to sync cart buyer identity on country change:', err);
    }

    // When a market is selected, align language directly to that market's native language
    if (!language) {
      const defaultLang = getDefaultLanguageForCountry(resolvedCountry);
      session.set('language', defaultLang);
    }
  }

  const requestUrl = new URL(request.url);
  const isLocal =
    requestUrl.hostname.includes('localhost') ||
    requestUrl.hostname.includes('127.0.0.1') ||
    requestUrl.hostname.includes('.tryhydrogen.dev');

  // Update returnTo URL query parameters so URL stays in sync with user's explicit choice
  let finalReturnTo = returnTo;
  try {
    const returnUrl = new URL(returnTo, requestUrl.origin);
    const finalLang = session.get('language') as string | undefined;
    const finalCtry = session.get('country') as string | undefined;
    returnUrl.searchParams.delete('lang');
    if (finalCtry) returnUrl.searchParams.set('country', finalCtry.toLowerCase());

    // Shopify Markets URL structure: Arabic = revenleather.com/ar/..., Indonesia = revenleather.id
    const basePath = returnUrl.pathname.replace(/^\/ar(?=\/|$)/, '') || '/';
    if (finalCtry === 'ID') {
      returnUrl.pathname = basePath;
    } else {
      returnUrl.pathname = finalLang === 'AR' ? `/ar${basePath === '/' ? '' : basePath}` : basePath;
    }

    if (!isLocal) {
      if (finalCtry === 'ID') {
        returnUrl.protocol = 'https:';
        returnUrl.hostname = 'revenleather.id';
        returnUrl.port = '';
        finalReturnTo = returnUrl.toString();
      } else {
        returnUrl.protocol = 'https:';
        returnUrl.hostname = 'revenleather.com';
        returnUrl.port = '';
        finalReturnTo = returnUrl.toString();
      }
    } else {
      finalReturnTo = `${returnUrl.pathname}${returnUrl.search}`;
    }
  } catch {
    finalReturnTo = returnTo;
  }

  const isJson = request.headers.get('Accept')?.includes('application/json');
  const cookieHeader = await session.commit();

  if (isJson) {
    return Response.json(
      {
        success: true,
        country: session.get('country'),
        language: session.get('language'),
        returnTo: finalReturnTo,
      },
      {
        headers: {
          'Set-Cookie': cookieHeader,
        },
      },
    );
  }

  return redirect(finalReturnTo, {
    headers: {
      'Set-Cookie': cookieHeader,
    },
  });
}
