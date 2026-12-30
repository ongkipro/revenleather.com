import type {ReactNode} from 'react';
import type {LandingIconName} from '~/lib/landing-pages';

/**
 * Leather-goods icons drawn as one set: 32 px grid, 1.5 px line, one soft tint per icon.
 * The tint shows the part the text talks about.
 */
const tint = {fill: 'currentColor', fillOpacity: 0.2, stroke: 'none'} as const;

const SHAPES: Record<LandingIconName, ReactNode> = {
  hide: (
    <>
      <path {...tint} d="M16 5.5c1.7 1.6 3.8 1.9 5.6 1.4l1.8 3c1.7.6 3.3.4 4.6-.2-.4 2.7-1.8 4.3-3.8 5.1v5.4c2 .9 3.3 2.6 3.8 5.3-2-.7-3.7-.6-5.2.5-1.8 1.4-3.8 2-6.8 2s-5-.6-6.8-2c-1.5-1.1-3.2-1.2-5.2-.5.5-2.7 1.8-4.4 3.8-5.3v-5.4c-2-.8-3.4-2.4-3.8-5.1 1.3.6 2.9.8 4.6.2l1.8-3c1.8.5 3.9.2 5.6-1.4z" />
      <path d="M16 5.5c1.7 1.6 3.8 1.9 5.6 1.4l1.8 3c1.7.6 3.3.4 4.6-.2-.4 2.7-1.8 4.3-3.8 5.1v5.4c2 .9 3.3 2.6 3.8 5.3-2-.7-3.7-.6-5.2.5-1.8 1.4-3.8 2-6.8 2s-5-.6-6.8-2c-1.5-1.1-3.2-1.2-5.2-.5.5-2.7 1.8-4.4 3.8-5.3v-5.4c-2-.8-3.4-2.4-3.8-5.1 1.3.6 2.9.8 4.6.2l1.8-3c1.8.5 3.9.2 5.6-1.4z" />
    </>
  ),
  cards: (
    <>
      <path {...tint} d="M8 14.5v-5A1.5 1.5 0 0 1 9.5 8h13A1.5 1.5 0 0 1 24 9.5v5z" />
      <path d="M8 14.5v-5A1.5 1.5 0 0 1 9.5 8h13A1.5 1.5 0 0 1 24 9.5v5M10.5 8V6.5A1.5 1.5 0 0 1 12 5h8a1.5 1.5 0 0 1 1.5 1.5V8M5 14.5h22V25a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM5 20h22" />
    </>
  ),
  phone: (
    <>
      <path {...tint} d="M11 17V6.5A1.5 1.5 0 0 1 12.5 5h7A1.5 1.5 0 0 1 21 6.5V17z" />
      <path d="M11 17V6.5A1.5 1.5 0 0 1 12.5 5h7A1.5 1.5 0 0 1 21 6.5V17M14.75 8h2.5M5 17h22v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM16 17v3.5" />
    </>
  ),
  coins: (
    <>
      <path {...tint} d="M11.13 16a6 6 0 1 1 9.74 0z" />
      <path d="M11.13 16a6 6 0 1 1 9.74 0M16 10.5v2.5M5 16h22v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM8.5 19.5h2M13 19.5h2M17.5 19.5h2M22 19.5h1.5" />
    </>
  ),
  size: (
    <>
      <path {...tint} d="M5 6h22v12H5z" />
      <path d="M6.5 6h19A1.5 1.5 0 0 1 27 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-19A1.5 1.5 0 0 1 5 16.5v-9A1.5 1.5 0 0 1 6.5 6zM5.5 25h21M8.5 22l-3 3 3 3M23.5 22l3 3-3 3" />
    </>
  ),
  warranty: (
    <>
      <path {...tint} d="M16 4.5l9.5 3.5v7.5c0 6-4 10-9.5 12-5.5-2-9.5-6-9.5-12V8z" />
      <path d="M16 4.5l9.5 3.5v7.5c0 6-4 10-9.5 12-5.5-2-9.5-6-9.5-12V8zM11.5 16l3.2 3.2 5.8-6" />
    </>
  ),
  stitch: (
    <>
      <path {...tint} d="M7 5h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
      <path d="M7 5h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM10.5 9.5h2M15 9.5h2M19.5 9.5h2M10.5 22.5h2M15 22.5h2M19.5 22.5h2M9.5 12.5v2M9.5 17.5v2M22.5 12.5v2M22.5 17.5v2" />
    </>
  ),
  wallet: (
    <>
      <path {...tint} d="M13.5 8h5v11.5a2.5 2.5 0 0 1-5 0z" />
      <path d="M6 8h20a1.5 1.5 0 0 1 1.5 1.5v13A1.5 1.5 0 0 1 26 24H6a1.5 1.5 0 0 1-1.5-1.5v-13A1.5 1.5 0 0 1 6 8zM13.5 8v11.5a2.5 2.5 0 0 0 5 0V8" />
      <circle cx="16" cy="18.5" r=".9" fill="currentColor" stroke="none" />
    </>
  ),
  box: (
    <>
      <path {...tint} d="M4.5 8h23v5.5h-23z" />
      <path d="M4.5 8h23v5.5h-23zM6.5 13.5V25A1.5 1.5 0 0 0 8 26.5h16a1.5 1.5 0 0 0 1.5-1.5V13.5M13 18h6" />
    </>
  ),
  certificate: (
    <>
      <circle {...tint} cx="21.5" cy="20" r="4" />
      <path d="M15.5 24.5H7A1.5 1.5 0 0 1 5.5 23V7A1.5 1.5 0 0 1 7 5.5h16A1.5 1.5 0 0 1 24.5 7v6.5M10 10.5h10M10 15h5.5M19 23.2V28.5l2.5-1.5 2.5 1.5v-5.3" />
      <circle cx="21.5" cy="20" r="4" />
    </>
  ),
  bag: (
    <>
      <path {...tint} d="M9.5 12h13l3 12.5a2 2 0 0 1-2 2.5h-15a2 2 0 0 1-2-2.5z" />
      <path d="M9.5 12h13l3 12.5a2 2 0 0 1-2 2.5h-15a2 2 0 0 1-2-2.5zM10.5 12L8 5.5c2.5 1.5 5 1.5 8 0 3 1.5 5.5 1.5 8 0L21.5 12M20 12v5M22.5 12l1 4.5" />
    </>
  ),
  shipping: (
    <>
      <path {...tint} d="M3.5 8h15.5v14H3.5z" />
      <path d="M8 22H5a1.5 1.5 0 0 1-1.5-1.5V9.5A1.5 1.5 0 0 1 5 8h12.5A1.5 1.5 0 0 1 19 9.5V22h-5.5M19 13h5l4.5 4.5V22h-2M21 22h-2" />
      <circle cx="10.75" cy="22.5" r="2.5" />
      <circle cx="23.75" cy="22.5" r="2.5" />
    </>
  ),
  returns: (
    <>
      <path {...tint} d="M7 13h18v13H7z" />
      <path d="M7 13h18v11.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 7 24.5zM12.5 21.5h5a2.25 2.25 0 0 0 0-4.5H12M14 15l-2 2 2 2M7 13l3-6.5h12l3 6.5" />
    </>
  ),
  strap: (
    <>
      <path {...tint} d="M6 17h20v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z" />
      <path d="M6 17h20v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2zM8.5 17v-2.5M23.5 17v-2.5M8.5 14.5C8.5 8.5 11 5 16 5s7.5 3.5 7.5 9.5M13.5 5.4v3.2h5V5.4" />
    </>
  ),
  compartments: (
    <>
      <path {...tint} d="M5 19h22v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" />
      <path d="M8 9V7a1.5 1.5 0 0 1 1.5-1.5h13A1.5 1.5 0 0 1 24 7v2M6.5 14v-3A1.5 1.5 0 0 1 8 9.5h16a1.5 1.5 0 0 1 1.5 1.5v3M5 14.5h22V25a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM5 19h22M14 23h4" />
    </>
  ),
  tote: (
    <>
      <path {...tint} d="M5 11h22v6.5H5z" />
      <path d="M6.5 11h19a1.5 1.5 0 0 1 1.5 1.5v11a2.5 2.5 0 0 1-2.5 2.5h-17A2.5 2.5 0 0 1 5 23.5v-11A1.5 1.5 0 0 1 6.5 11zM5 17.5h9M18 17.5h9M14 16h4v3.5h-4zM11.5 11V8.5a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2V11" />
    </>
  ),
  engraving: (
    <>
      <path {...tint} d="M20.5 5.5l6 6L14 24l-7 1 1-7z" />
      <path d="M20.5 5.5l6 6L14 24l-7 1 1-7zM17 9l6 6M8 18l6 6M17 27.5h10" />
    </>
  ),
  gift: (
    <>
      <path {...tint} d="M13.5 11h5v16h-5z" />
      <path d="M5 11h22v4.5H5zM7 15.5V25.5A1.5 1.5 0 0 0 8.5 27h15a1.5 1.5 0 0 0 1.5-1.5V15.5M16 11v16M16 11c-3.5 0-6.5-1-6.5-3.5C9.5 5.8 10.7 5 12 5c2.5 0 4 3 4 6zM16 11c3.5 0 6.5-1 6.5-3.5C22.5 5.8 21.3 5 20 5c-2.5 0-4 3-4 6z" />
    </>
  ),
};

export function LandingIcon({name, className = 'w-7 h-7'}: {name: LandingIconName; className?: string}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {SHAPES[name]}
    </svg>
  );
}
