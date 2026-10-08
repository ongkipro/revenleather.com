import {redirect} from 'react-router';
import type {LoaderFunctionArgs} from 'react-router';

export async function loader({}: LoaderFunctionArgs) {
  return redirect('/', {status: 301});
}

export default function BlogHandleIndex() {
  return null;
}
