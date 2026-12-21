'use client';

import Link from 'next/link';
import { contactInfo } from '@/data/contact';
import { navItems } from '@/data/navigation';
import { Mail, MapPin, MessageSquareWarning, Phone } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { pickLocalized } from '@/lib/localized';

declare global {
  interface Window {
    BCSEKit?: { open: () => void; setUser?: (u: unknown) => void };
  }
}

/** Mở widget "Báo lỗi / góp ý" của BCSE KIT (id.bcse-vju.com/kit). Kit chưa tải → mở mail dự phòng. */
function openFeedback() {
  if (typeof window !== 'undefined' && window.BCSEKit?.open) {
    window.BCSEKit.open();
  } else {
    window.location.href = `mailto:${contactInfo.emails.info}?subject=${encodeURIComponent('[sv08] Báo lỗi / góp ý')}`;
  }
}

export default function Footer() {
  const { t, lang } = useLang();
  const fbLabel = lang === 'vi' ? 'Báo lỗi / góp ý' : lang === 'ja' ? '不具合報告・ご意見' : 'Report a bug / feedback';
  return (
    <footer className="bg-surface border-t border-line/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          <div>
            <span className="font-display font-bold text-xl text-sky-400">BCSE</span>
            <p className="text-sm text-ink-4 mt-3 leading-relaxed">
              {pickLocalized(contactInfo.program, lang)}
            </p>
            <p className="text-sm text-ink-5 mt-2">{pickLocalized(contactInfo.university, lang)}</p>
            <button
              type="button"
              onClick={openFeedback}
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-amber-400/50 px-4 text-sm font-semibold text-amber-300 hover:bg-amber-400/10"
            >
              <MessageSquareWarning className="h-4 w-4" aria-hidden="true" />
              {fbLabel}
            </button>
          </div>

          <nav aria-label={t('footer.program')}>
            <h3 className="text-sm font-semibold text-ink mb-3 sm:mb-4">{t('footer.program')}</h3>
            <ul className="grid grid-cols-2 gap-x-4 sm:block sm:space-y-0">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex min-h-[44px] items-center text-sm text-ink-4 hover:text-ink transition-colors sm:min-h-[36px]"
                  >
                    {t(item.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-sm font-semibold text-ink mb-4">{t('footer.campus')}</h3>
            {contactInfo.campuses.map((campus, idx) => (
              <div key={idx} className="mb-4">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-sky-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-sm text-ink">{pickLocalized(campus.name, lang)}</p>
                    <p className="text-sm text-ink-5">{pickLocalized(campus.address, lang)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink mb-4">{t('footer.contact')}</h3>
            <div className="space-y-1">
              <a
                href={`tel:${contactInfo.phones.hotline1.replace(/[^0-9+]/g, '')}`}
                className="flex min-h-[44px] items-center gap-2 text-sm text-ink-4 hover:text-ink"
              >
                <Phone className="w-4 h-4 text-sky-400 flex-shrink-0" aria-hidden="true" />
                <span>{contactInfo.phones.hotline1} <span className="text-ink-5 text-xs">(Zalo)</span></span>
              </a>
              <a href={`mailto:${contactInfo.emails.admission}`} className="flex min-h-[44px] items-center gap-2 text-sm text-ink-4 hover:text-ink transition-colors">
                <Mail className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                <span className="truncate">{contactInfo.emails.admission}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-line/[0.06] flex flex-col items-center gap-2 text-center text-xs text-ink-4 sm:flex-row sm:justify-between sm:text-left">
          <span>&copy; {new Date().getFullYear()} BCSE — {t('footer.copyright')}</span>
          <span>
            {lang === 'vi' ? 'Hệ sinh thái số BCSE · ĐH Việt Nhật' : lang === 'ja' ? 'BCSE デジタルエコシステム・VJU' : 'BCSE digital ecosystem · VJU'}
            {' · '}
            <Link href="/services" className="underline decoration-dotted underline-offset-4 hover:text-ink">
              {lang === 'vi' ? 'Tất cả dịch vụ' : lang === 'ja' ? '全サービス' : 'All services'}
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
