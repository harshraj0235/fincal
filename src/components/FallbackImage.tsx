"use client";
import React from 'react';

/** An <img> that swaps to a fallback picture if the main one fails to load. */
export function FallbackImage({ fallback, ...props }: React.ImgHTMLAttributes<HTMLImageElement> & { fallback: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...props}
      onError={(e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = fallback;
      }}
    />
  );
}
