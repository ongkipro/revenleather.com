import React from 'react';

interface StructuredDataProps {
  schema: Record<string, unknown> | Array<Record<string, unknown>>;
}

export function StructuredData({schema}: StructuredDataProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
}
