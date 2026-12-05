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
    /** Conversions API token for that dataset (Events Manager → Settings → Conversions API). Secret. */
    META_CAPI_ACCESS_TOKEN?: string;
    /** Optional Events Manager test code; set only while checking Test Events. */
    META_CAPI_TEST_EVENT_CODE?: string;
    /** Comma-separated Google tag IDs (GT-/G-/AW-) used by the Google & YouTube app. */
    PUBLIC_GOOGLE_TAG_ID?: string;
  }
}

export {};
