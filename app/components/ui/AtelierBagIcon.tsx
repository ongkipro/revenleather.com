import React from 'react';

export interface AtelierBagIconProps {
  className?: string;
  strokeWidth?: number;
}

/**
 * AtelierBagIcon - Handcrafted Luxury Leather Tote & Bag Signature Icon
 * Designed specifically for Reven Leather to replace generic default Shopify cart icons.
 * Features architectural leather handles, tapered structured body, and subtle saddle stitch.
 */
export const AtelierBagIcon: React.FC<AtelierBagIconProps> = ({
  className = 'w-5 h-5',
  strokeWidth = 1.6,
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Architectural curved leather handles */}
    <path d="M8.5 8V5.8a3.5 3.5 0 0 1 7 0V8" />
    {/* Tapered structured atelier leather tote body */}
    <path d="M4 8.5h16l-1.25 11.2a2 2 0 0 1-2 1.8H7.25a2 2 0 0 1-2-1.8L4 8.5Z" />
    {/* Atelier horizontal saddle-stitch craft accent */}
    <path d="M10 13.5h4" strokeWidth={strokeWidth * 0.8} strokeOpacity="0.75" />
  </svg>
);
