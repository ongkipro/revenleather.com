import React, {useState, useEffect} from 'react';
import {
  Outlet,
  useRouteError,
  isRouteErrorResponse,
  type ShouldRevalidateFunction,
  Links,
  Meta,
  Scripts,
  ScrollRestoration,
  useLoaderData,
} from 'react-router';
import {useNonce} from '@shopify/hydrogen';
import appStyles from '~/styles/app.css?url';
import {PageLayout} from '~/components/layout/PageLayout';
import {CartDrawer} from '~/components/cart/CartDrawer';
import {SearchModal} from '~/components/search/SearchModal';

export const shouldRevalidate: ShouldRevalidateFunction = ({
  formMethod,
  currentUrl,
  nextUrl,
}) => {
  if (formMethod && formMethod !== 'GET') return true;
  if (currentUrl.toString() === nextUrl.toString()) return true;
  return false;
};

export function links() {
  return [
    {rel: 'preconnect', href: 'https://cdn.shopify.com'},
    {rel: 'dns-prefetch', href: 'https://cdn.shopify.com'},
    {rel: 'preconnect', href: 'https://fonts.googleapis.com'},
    {rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' as const},
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,600&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap',
    },
    {rel: 'icon', type: 'image/x-icon', href: '/favicon.ico'},
    {rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon.png'},
    {rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png'},
    {rel: 'stylesheet', href: appStyles},
  ];
}

export async function loader({context}: {context: any}) {
  const {storefront, env, cart} = context;

  // Defer cart load
  const cartPromise = cart.get();

  return {
    publicStoreDomain: env.PUBLIC_STORE_DOMAIN,
    cart: await cartPromise,
  };
}

export function Layout({children}: {children?: React.ReactNode}) {
  const nonce = useNonce();

  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover"
        />
        <meta name="theme-color" content="#FAF8F5" />
        <Meta />
        <Links />
      </head>
      <body className="bg-canvas text-text-primary antialiased selection:bg-accent-cognac selection:text-white min-h-screen flex flex-col font-sans">
        {children}
        <ScrollRestoration nonce={nonce} />
        <Scripts nonce={nonce} />
      </body>
    </html>
  );
}

export default function App() {
  const data = useLoaderData<typeof loader>();
  const cartQuantity = data?.cart?.totalQuantity || 0;
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleOpenCart = () => setIsCartOpen(true);
    const handleOpenSearch = () => setIsSearchOpen(true);

    window.addEventListener('open-cart', handleOpenCart);
    window.addEventListener('open-search', handleOpenSearch);

    return () => {
      window.removeEventListener('open-cart', handleOpenCart);
      window.removeEventListener('open-search', handleOpenSearch);
    };
  }, []);

  return (
    <PageLayout
      cartQuantity={cartQuantity}
      onOpenCart={() => setIsCartOpen(true)}
      onOpenSearch={() => setIsSearchOpen(true)}
    >
      <Outlet />
      <CartDrawer isOpen={isCartOpen} onOpenChange={setIsCartOpen} />
      <SearchModal isOpen={isSearchOpen} onOpenChange={setIsSearchOpen} />
    </PageLayout>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  let errorMessage = 'Terjadi kesalahan internal yang tidak diharapkan.';
  let errorStatus = 500;

  if (isRouteErrorResponse(error)) {
    errorMessage = error.data?.message ?? error.statusText;
    errorStatus = error.status;
  } else if (error instanceof Error) {
    errorMessage = error.message;
  }

  return (
    <div className="min-h-screen bg-canvas flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 rounded-full bg-surface-elevated border border-border-subtle flex items-center justify-center mb-6 text-accent-cognac font-serif text-2xl font-bold">
        RL
      </div>
      <h1 className="font-serif text-4xl text-text-primary mb-3">
        {errorStatus === 404 ? 'Halaman Tidak Ditemukan' : 'Gangguan Layanan Sementara'}
      </h1>
      <p className="text-text-secondary max-w-md mb-8 leading-relaxed text-sm">
        {errorStatus === 404
          ? 'Halaman atau produk kulit yang Anda cari mungkin telah dipindahkan atau tautan tidak valid.'
          : errorMessage}
      </p>
      <a
        href="/"
        className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-accent-cognac text-white font-medium text-sm hover:bg-accent-cognac/90 transition-colors shadow-sm"
      >
        Kembali ke Beranda Utama
      </a>
    </div>
  );
}
