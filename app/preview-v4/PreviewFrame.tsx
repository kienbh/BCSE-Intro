'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';

const originalRoutes = new Set(['/', '/curriculum', '/research', '/facilities', '/faculty', '/services', '/contact']);

/** Preview-only presentation adapter. The production pages and their data stay untouched. */
export default function PreviewFrame({ children }: { children: ReactNode }) {
  const [redesigned, setRedesigned] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    document.documentElement.dataset.sv08Preview = redesigned ? 'new' : 'original';
    return () => { delete document.documentElement.dataset.sv08Preview; };
  }, [redesigned]);

  useEffect(() => {
    // Intercept only ordinary local navigation. Modified clicks retain the original URL.
    const navigate = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element).closest<HTMLAnchorElement>('a[href]');
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download') || anchor.closest('.sv08-review-bar')) return;
      const raw = anchor.getAttribute('href');
      if (!raw || raw.startsWith('#')) return;
      const url = new URL(anchor.href);
      const path = url.pathname.replace(/\/$/, '') || '/';
      if (url.origin !== window.location.origin || !originalRoutes.has(path)) return;
      event.preventDefault();
      // Let source onClick handlers still run (notably mobile-menu close).
      // Next Link observes defaultPrevented and does not navigate to the original.
      router.push(`/preview-v4${path === '/' ? '/' : path + '/'}${url.search}${url.hash}`);
    };
    document.addEventListener('click', navigate, true);
    return () => document.removeEventListener('click', navigate, true);
  }, [router]);

  const originalPath = pathname.replace(/^\/preview-v4/, '') || '/';
  return (
    <>
      <aside className="sv08-review-bar" aria-label="Đối chiếu giao diện thử nghiệm">
        <span className="sv08-review-label">SV08 <span> / Bản thử 04</span></span>
        <div className="sv08-review-modes" role="group" aria-label="Cách trình bày">
          <button type="button" aria-pressed={!redesigned} onClick={() => setRedesigned(false)}>Giao diện cũ</button>
          <button type="button" aria-pressed={redesigned} onClick={() => setRedesigned(true)}>Giao diện mới</button>
        </div>
        <Link className="sv08-review-curriculum" href="/preview-v4/curriculum/">Khung chương trình ↗</Link>
        <a className="sv08-review-source" href={originalPath} target="_blank" rel="noreferrer">Mở trang gốc ↗</a>
      </aside>
      <div className="sv08-content" data-page={originalPath.replace(/\/$/, '') || '/'}>{children}</div>
    </>
  );
}
