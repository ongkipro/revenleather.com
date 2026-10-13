import type {LoaderFunctionArgs, MetaFunction} from 'react-router';

export const meta: MetaFunction = () => [
  {title: 'Page Not Found - Reven Leather'},
  {
    name: 'description',
    content:
      'The piece or archival collection you are seeking may have been relocated or is currently unavailable.',
  },
  {name: 'robots', content: 'noindex, nofollow'},
];

export async function loader({request}: LoaderFunctionArgs) {
  throw new Response(`${new URL(request.url).pathname} not found`, {
    status: 404,
  });
}

export default function CatchAllRoute() {
  return null;
}
