import {redirect, type LoaderFunctionArgs} from 'react-router';

export function loader({request}: LoaderFunctionArgs) {
  const pathname = new URL(request.url).pathname;
  const target = pathname === '/ar' || pathname.startsWith('/ar/') ? '/ar' : '/';
  return redirect(target, {status: 301});
}
