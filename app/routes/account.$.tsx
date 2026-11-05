import React from 'react';
import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {AccountDashboard} from '~/components/account/AccountDashboard';

export const meta: MetaFunction = () => {
  return [
    {title: 'Atelier Account & Order History - Reven Leather'},
    {
      name: 'description',
      content:
        'Manage your order history, carrier tracking numbers, addresses, and 1-year craftsman warranty records.',
    },
    {name: 'robots', content: 'noindex, nofollow'},
    {name: 'author', content: 'Reven Leather'},
    {name: 'publisher', content: 'Reven Leather'},
  ];
};

export async function loader({request, context}: LoaderFunctionArgs) {
  return {
    isAuthenticated: true,
  };
}

export default function AccountRoute() {
  return <AccountDashboard />;
}
