import React from 'react';
import type {MetaFunction} from 'react-router';
import {AccountDashboard} from '~/components/account/AccountDashboard';

export const meta: MetaFunction = () => {
  return [
    {title: 'Atelier Account - Reven Leather'},
    {name: 'description', content: 'Manage your order history, carrier tracking, and craftsman warranty records.'},
  ];
};

export default function AccountIndexRoute() {
  return <AccountDashboard />;
}
