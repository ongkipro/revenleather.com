import React from 'react';
import {Link} from 'react-router';
import {Lock, ArrowRight} from 'lucide-react';
import {Button} from '~/components/ui/Button';

export default function AccountLoginRoute() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-12 px-4 bg-canvas">
      <div className="max-w-md w-full bg-[#FAF8F5] p-8 rounded-none border border-[#DCD5C8] text-center shadow-xs">
        <div className="w-12 h-12 rounded-none border border-[#DCD5C8] bg-[#FAF8F5] text-[#8F4820] flex items-center justify-center mx-auto mb-4">
          <Lock className="w-5 h-5 text-[#C29B4A]" />
        </div>
        <h1 className="font-serif text-2xl text-[#1A1614] mb-2 font-normal">
          Masuk ke Akun Anda
        </h1>
        <p className="text-xs text-[#5E564E] mb-6 font-light leading-relaxed">
          Akses riwayat pesanan, lacak nomor resi ekspedisi, dan klaim garansi 1 tahun produk kulit Anda.
        </p>
        <Link to="/account">
          <Button
            variant="primary"
            size="lg"
            className="w-full bg-[#1A1614] hover:bg-[#8F4820] text-white font-mono tracking-[0.2em] uppercase rounded-none h-12 transition-colors duration-300 shadow-xs"
          >
            <span>Buka Dashboard Akun</span>
            <ArrowRight className="w-4 h-4 ml-2 text-[#C29B4A]" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
