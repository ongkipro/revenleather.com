import {redirect} from 'react-router';

export function loader() {
  return redirect('/account');
}

export default function AccountOrderRoute() {
  return null;
}
