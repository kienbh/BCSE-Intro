'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { navItems, desktopNav, ctaButton } from '@/data/navigation';
import { useLang } from '@/lib/i18n';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';
import { ChevronDown, Menu, X } from 'lucide-react';

const isCurrent = (pathname: string | null, href: string) =>
  href === '/' ? pathname === '/' : !!pathname && pathname.startsWith(href);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [groupOpen, setGroupOpen] = useState(false);
  const groupRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { t, lang } = useLang();
  // SV08 là CỬA VÀO cả hệ sinh thái (entrance hub), không tự xử lý đăng nhập —
  // nút dẫn sang bcse-id (SSO chung). Nhãn nói "vào hệ", không phải "đăng nhập".
  const enterLabel = lang === 'vi' ? 'Vào hệ BCSE' : lang === 'ja' ? 'BCSEに入る' : 'Enter BCSE';

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Đóng menu nhóm khi bấm ra ngoài / Esc
  useEffect(() => {
    if (!groupOpen) return;
    const onClick = (e: MouseEvent) => {
      if (groupRef.current && !groupRef.current.contains(e.target as Node)) setGroupOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setGroupOpen(false);
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [groupOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const linkCls = (active: boolean) =>
    cn(
      'inline-flex h-11 items-center whitespace-nowrap px-3 text-sm font-semibold rounded-lg transition-colors hover:bg-fill/5',
      active ? 'text-ink' : 'text-ink-2 hover:text-ink',
    );

  return (
    <nav
      aria-label={lang === 'vi' ? 'Điều hướng chính' : 'Main navigation'}
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-300',
        scrolled || mobileOpen
          ? 'bg-surface/95 backdrop-blur-xl border-b border-line/[0.06] shadow-lg'
          : 'bg-transparent',
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-20">
          <Link href="/" className="flex shrink-0 items-center gap-3 rounded-lg" aria-label="BCSE — Trang chủ">
            <img
              src="/images/logos/vju.jpg"
              alt=""
              width={56}
              height={56}
              className="h-12 w-12 sm:h-14 sm:w-14 rounded-full object-cover ring-2 ring-sky-400/30"
            />
            <div className="flex flex-col leading-tight">
              <span className="font-display font-bold text-2xl text-sky-400">BCSE</span>
              <span className="text-xs text-ink-4 hidden 2xl:inline whitespace-nowrap">Vietnam Japan University — ĐHQGHN</span>
            </div>
          </Link>

          <div className="hidden xl:flex items-center gap-0.5">
            {desktopNav.map((entry) =>
              entry.kind === 'link' ? (
                <Link
                  key={entry.href}
                  href={entry.href}
                  aria-current={isCurrent(pathname, entry.href) ? 'page' : undefined}
                  className={linkCls(isCurrent(pathname, entry.href))}
                >
                  {t(entry.labelKey)}
                </Link>
              ) : (
                <div key="group" ref={groupRef} className="relative">
                  <button
                    type="button"
                    aria-expanded={groupOpen}
                    aria-controls="nav-group-menu"
                    onClick={() => setGroupOpen((v) => !v)}
                    className={cn(linkCls(entry.items.some((i) => isCurrent(pathname, i.href))), 'gap-1')}
                  >
                    {entry.label[lang]}
                    <ChevronDown className={cn('h-4 w-4 transition-transform', groupOpen && 'rotate-180')} aria-hidden="true" />
                  </button>
                  {groupOpen && (
                    <div
                      id="nav-group-menu"
                      className="absolute left-0 mt-1 min-w-[200px] rounded-xl border border-line/[0.08] bg-surface/95 p-1.5 shadow-xl backdrop-blur-xl"
                    >
                      {entry.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setGroupOpen(false)}
                          aria-current={isCurrent(pathname, item.href) ? 'page' : undefined}
                          className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-semibold text-ink-2 hover:bg-fill/5 hover:text-ink"
                        >
                          {t(item.labelKey)}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ),
            )}
            <div className="flex items-center gap-0.5 ml-2 pl-2 border-l border-line/10">
              <LanguageToggle />
              <ThemeToggle />
            </div>
            <a
              href="https://id.bcse-vju.com"
              title={lang === 'vi' ? 'Đăng nhập bằng tài khoản VJU để vào hệ sinh thái BCSE' : lang === 'ja' ? 'VJUアカウントでBCSEエコシステムへ' : 'Sign in with your VJU account to enter the BCSE ecosystem'}
              className="ml-2 inline-flex h-11 items-center whitespace-nowrap px-4 text-sm font-semibold border border-sky-400/60 bg-surface/70 text-sky-300 hover:bg-sky-400/15 rounded-xl transition-colors"
            >
              {enterLabel}
            </a>
            <a
              href={ctaButton.href}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 inline-flex h-11 items-center whitespace-nowrap px-4 text-sm font-semibold bg-amber-500 hover:bg-amber-400 text-slate-900 rounded-xl transition-colors"
            >
              {t('nav.cta')}
            </a>
          </div>

          <div className="xl:hidden flex items-center gap-0.5">
            <LanguageToggle />
            <ThemeToggle />
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-ink-3 hover:text-ink"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-menu" className="xl:hidden max-h-[calc(100svh-5rem)] overflow-y-auto bg-surface/98 backdrop-blur-xl border-t border-line/[0.06]">
          <div className="px-4 py-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrent(pathname, item.href) ? 'page' : undefined}
                className="flex min-h-[48px] items-center px-4 font-semibold text-ink-2 hover:text-ink hover:bg-fill/5 rounded-lg transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {t(item.labelKey)}
              </Link>
            ))}
            <a
              href="https://id.bcse-vju.com"
              className="flex min-h-[48px] items-center justify-center mx-4 mt-3 px-4 font-semibold border border-sky-400/60 text-sky-300 rounded-xl"
              onClick={() => setMobileOpen(false)}
            >
              {enterLabel}
            </a>
            <a
              href={ctaButton.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] items-center justify-center mx-4 mt-3 px-4 font-semibold bg-amber-500 text-slate-900 rounded-xl"
              onClick={() => setMobileOpen(false)}
            >
              {t('nav.cta')}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
