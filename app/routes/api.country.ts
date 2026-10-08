import type {ActionFunctionArgs} from 'react-router';
import {redirect} from 'react-router';
import {COUNTRY_REGEX} from '~/lib/i18n';

export async function action({request, context}: ActionFunctionArgs) {
  const {session, cart} = context;
  const formData = await request.formData();
  const country = (formData.get('country') as string)?.toUpperCase();
  const returnTo = (formData.get('returnTo') as string) || '/';

  if (!country || !COUNTRY_REGEX.test(country)) {
    return Response.json({error: 'Invalid country code'}, {status: 400});
  }

  session.set('country', country);

  // Sync buyer identity on existing cart if present
  try {
    const existingCart = await cart.get();
    if (existingCart?.id) {
      await cart.updateBuyerIdentity({countryCode: country as any});
    }
  } catch (err) {
    console.error('Failed to sync cart buyer identity on country change:', err);
  }

  const isJson = request.headers.get('Accept')?.includes('application/json');
  const cookieHeader = await session.commit();

  if (isJson) {
    return Response.json(
      {success: true, country},
      {
        headers: {
          'Set-Cookie': cookieHeader,
        },
      },
    );
  }

  return redirect(returnTo, {
    headers: {
      'Set-Cookie': cookieHeader,
    },
  });
}
