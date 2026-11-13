import {redirect} from 'react-router';
import faviconIcoUrl from '~/assets/favicon.ico?url';

export async function loader() {
  return redirect(faviconIcoUrl, {
    status: 302,
    headers: {
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
