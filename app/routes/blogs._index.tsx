import {redirect} from 'react-router';
import type {LoaderFunctionArgs} from 'react-router';

export async function loader({}: LoaderFunctionArgs) {
  return redirect('/blogs/jurnal', {status: 302});
}

export default function BlogsIndex() {
  return null;
}
