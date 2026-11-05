import {redirect} from 'react-router';
import type {LoaderFunctionArgs} from 'react-router';

export async function loader({request}: LoaderFunctionArgs) {
  const pathname = new URL(request.url).pathname;
  const target = pathname === '/ar' || pathname.startsWith('/ar/') ? '/ar' : '/';
  return redirect(target, {status: 301});
}

export default function BlogHandleIndex() {
  return null;
}
