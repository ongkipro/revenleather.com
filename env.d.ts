/// <reference types="vite/client" />
/// <reference types="react-router" />
/// <reference types="@shopify/oxygen-workers-types" />
/// <reference types="@shopify/hydrogen/react-router-types" />

declare global {
  interface Env {
    PUBLIC_STOREFRONT_ID: string;
    PRIVATE_STOREFRONT_API_TOKEN: string;
    /** Same pixel/dataset ID as the Facebook & Instagram app (Events Manager). */
    PUBLIC_META_PIXEL_ID?: string;
    /** Comma-separated Google tag IDs (GT-/G-/AW-) used by the Google & YouTube app. */
    PUBLIC_GOOGLE_TAG_ID?: string;
  }
}

export {};
