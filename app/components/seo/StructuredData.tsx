import React from 'react';

interface StructuredDataProps {
  schema: Record<string, unknown> | Array<Record<string, unknown>>;
}

export function StructuredData({schema}: StructuredDataProps) {
  const safeJson = JSON.stringify(schema)
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: safeJson,
      }}
    />
  );
}
