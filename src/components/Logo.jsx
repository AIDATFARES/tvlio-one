'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Mark: dark play triangle on a flat aqua tile (same drawing as public/brand/tvlio-mark.svg). */
export function LogoMark({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="tl-logo__mark">
      <rect width="64" height="64" rx="14" fill="#2fd3c1" />
      <path d="M24 17l23 15-23 15z" fill="#141015" />
      <rect x="13" y="22" width="5" height="20" rx="2.5" fill="#141015" opacity="0.55" />
    </svg>
  );
}

/** Tvlio logo, linking home (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="Tvlio IPTV, home page" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Tvlio</span>
        <span className="mi-logo__sub">IPTV</span>
      </span>
    </Link>
  );
}
