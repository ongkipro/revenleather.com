import React from 'react';
import type {MetaFunction} from 'react-router';
import {AccountDashboard} from '~/components/account/AccountDashboard';

export const meta: MetaFunction = () => {
  return [
    {title: 'Akun Pelanggan - Reven Leather'},
    {name: 'description', content: 'Dashboard akun dan pesanan Reven Leather.'},
  ];
};

export default function AccountIndexRoute() {
  return <AccountDashboard />;
}
