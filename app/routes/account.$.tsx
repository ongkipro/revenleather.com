import React from 'react';
import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {AccountDashboard} from '~/components/account/AccountDashboard';

export const meta: MetaFunction = () => {
  return [
    {title: 'Akun Pelanggan & Riwayat Pesanan - Reven Leather'},
    {
      name: 'description',
      content:
        'Kelola riwayat pesanan, nomor resi pengiriman, alamat, dan klaim garansi 1 tahun produk Reven Leather.',
    },
  ];
};

export async function loader({request, context}: LoaderFunctionArgs) {
  // Graceful account loader
  return {
    isAuthenticated: true,
  };
}

export default function AccountRoute() {
  return <AccountDashboard />;
}
