import React from 'react';
import {Link} from 'react-router';
import {Lock, ArrowRight} from 'lucide-react';
import {Button} from '~/components/ui/Button';

export default function AccountLoginRoute() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-12 px-4 bg-canvas">
      <div className="max-w-md w-full bg-surface p-8 rounded-none border border-border-subtle text-center shadow-xs">
        <div className="w-12 h-12 rounded-none border border-border-subtle bg-accent-cognac/10 text-accent-cognac flex items-center justify-center mx-auto mb-4">
          <Lock className="w-6 h-6" />
        </div>
        <h1 className="font-serif text-2xl text-text-primary mb-2 font-normal">
          Masuk ke Akun Anda
        </h1>
        <p className="text-xs text-text-secondary mb-6 font-light">
          Akses riwayat pesanan, lacak nomor resi ekspedisi, dan klaim garansi 1 tahun produk kulit Anda.
        </p>
        <Link to="/account">
          <Button
            variant="primary"
            size="lg"
            className="w-full bg-accent-cognac text-white"
          >
            <span>Buka Dashboard Akun</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
