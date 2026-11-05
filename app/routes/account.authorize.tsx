import {redirect} from 'react-router';
import {ACCOUNT_URL} from '~/lib/domain';

export function loader() {
  return redirect(ACCOUNT_URL, 302);
}
