'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { siteNav } from '@/data/mock';

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="logo">
          <Image src="/logo.jpeg" alt="AgriSeta" width={55} height={55} style={{ borderRadius: '50%', objectFit: 'cover' }} />
          <span>AgriSeta</span>
        </Link>

        <button
          className={`hamburger${open ? ' open' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav-menu${open ? ' open' : ''}`}>
          {siteNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link${path === item.href ? ' active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
