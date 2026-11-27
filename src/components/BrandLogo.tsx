import { useState } from 'react';
import { STITCH_LOGO_URL } from '../data/warehouseData';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
}

export function BrandLogo({ variant = 'light' }: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <span
        className={`inline-flex h-10 w-10 items-center justify-center rounded-lg font-display text-sm font-extrabold tracking-tight ${
          variant === 'dark'
            ? 'bg-secondary-container text-on-secondary-fixed'
            : 'bg-primary text-secondary-container'
        }`}
        aria-hidden="true"
      >
        WB
      </span>
    );
  }

  return (
    <img
      src={STITCH_LOGO_URL}
      alt="WABS Logistics Logo"
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className="h-12 w-auto object-contain shrink-0"
    />
  );
}
