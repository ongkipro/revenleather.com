import React from 'react';
import type {MetaFunction} from 'react-router';
import {AccountDashboard} from '~/components/account/AccountDashboard';

export const meta: MetaFunction = () => {
  return [
    {title: 'Atelier Account - Reven Leather'},
    {name: 'description', content: 'Manage your order history, carrier tracking, and craftsman warranty records.'},
    {name: 'robots', content: 'noindex, nofollow'},
    {name: 'author', content: 'Reven Leather'},
    {name: 'publisher', content: 'Reven Leather'},
  ];
};

export default function AccountIndexRoute() {
  return <AccountDashboard />;
}
