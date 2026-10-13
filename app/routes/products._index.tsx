import {redirect, type LoaderFunctionArgs} from 'react-router';

export function loader({request}: LoaderFunctionArgs) {
  const pathname = new URL(request.url).pathname;
  const prefix = pathname === '/ar' || pathname.startsWith('/ar/') ? '/ar' : '';
  return redirect(`${prefix}/collections/all`, 301);
}
