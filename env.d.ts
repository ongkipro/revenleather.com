/// <reference types="vite/client" />
/// <reference types="react-router" />
/// <reference types="@shopify/oxygen-workers-types" />
/// <reference types="@shopify/hydrogen/react-router-types" />

declare global {
  interface Env {
    PUBLIC_STOREFRONT_ID: string;
    PRIVATE_STOREFRONT_API_TOKEN: string;
    PUBLIC_META_PIXEL_ID?: string;
    META_CAPI_ACCESS_TOKEN?: string;
    META_TEST_EVENT_CODE?: string;
    SHOPIFY_WEBHOOK_SECRET?: string;
  }
}

export {};
