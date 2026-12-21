'use client';

import Link from 'next/link';
import { ArrowRight, ExternalLink, KeyRound } from 'lucide-react';
import { services } from '@/data/services';
import { getIcon } from '@/lib/utils';
import { useLang } from '@/lib/i18n';

/**
 * Khối "Cho SV đang học" (12/2026) — đặt NGAY SAU HERO, chữa bệnh "chôn cổng tốt"
 * (trước đây hub dịch vụ là khối 9/12). Chỉ gồm các cổng dùng hằng ngày; URL + trạng
 * thái lấy từ data/services.ts (một nguồn sự thật), tên ngắn + 1 dòng mô tả cho mobile.
 */
type L = { vi: string; en: string; ja: string };
const HUB: { id: string; short: L; hint: L }[] = [
  {
    id: 'compass',
    short: { vi: 'BCSE Compass', en: 'BCSE Compass', ja: 'BCSE Compass' },
    hint: { vi: 'Tiến độ tín chỉ & định hướng', en: 'Credit progress & direction', ja: '単位進捗・進路' },
  },
  {
    id: 'bcse-tracker',
    short: { vi: 'BCSE Tracker', en: 'BCSE Tracker', ja: 'BCSE Tracker' },
    hint: { vi: 'Rà soát tín chỉ theo khung', en: 'Credit audit by curriculum', ja: 'カリキュラム別単位確認' },
  },
  {
    id: 'hardware-lab-portal',
    short: { vi: 'Hardware Lab', en: 'Hardware Lab', ja: 'ハードウェアラボ' },
    hint: { vi: 'Đặt kit FPGA · Jetson · RPi', en: 'Book FPGA · Jetson · RPi kits', ja: 'FPGA・Jetson・RPi 予約' },
  },
  {
    id: 'bcse-books',
    short: { vi: 'Tủ sách BCSE', en: 'BCSE Bookshelf', ja: 'BCSE 本棚' },
    hint: { vi: 'Giáo trình theo học phần', en: 'Textbooks by course', ja: '科目別教科書' },
  },
  {
    id: 'career-portal',
    short: { vi: 'Thực tập', en: 'Internships', ja: 'インターン' },
    hint: { vi: 'Đăng ký thực tập, tuyển dụng', en: 'Internship sign-up & jobs', ja: 'インターン登録・求人' },
  },
  {
    id: 'thesis-review',
    short: { vi: 'Khóa luận', en: 'Thesis', ja: '卒業論文' },
    hint: { vi: 'Tiến độ KLTN, hội đồng', en: 'Thesis progress & committees', ja: '卒論進捗・審査' },
  },
];

const TITLE: L = { vi: 'Bạn là SV BCSE đang học?', en: 'Current BCSE student?', ja: 'BCSE の在学生ですか？' };
const SUB: L = {
  vi: 'Lối vào nhanh các dịch vụ dùng hằng ngày.',
  en: 'Quick access to the services you use every day.',
  ja: '毎日使うサービスへのショートカット。',
};

export default function StudentHub() {
  const { lang } = useLang();
  const items = HUB.map((h) => ({ ...h, svc: services.find((s) => s.id === h.id) })).filter(
    (h) => h.svc && h.svc.status === 'active',
  );
  const total = services.filter((s) => s.audience.includes('student')).length;

  return (
    <section id="sv-dang-hoc" className="scroll-mt-20 px-4 sm:px-6 lg:px-8 py-10 sm:py-16 border-b border-line/[0.06] bg-surface/40">
      <div className="container-max">
        <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-400">
              {lang === 'vi' ? 'Cho sinh viên đang học' : lang === 'ja' ? '在学生向け' : 'For current students'}
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-serif font-semibold text-ink">{TITLE[lang]}</h2>
            <p className="mt-1 text-base text-ink-4">{SUB[lang]}</p>
          </div>
          <a
            href="https://id.bcse-vju.com"
            className="mt-3 sm:mt-0 inline-flex min-h-[44px] items-center gap-2 self-start rounded-xl border border-sky-400/50 px-4 text-sm font-semibold text-sky-300 hover:bg-sky-400/10"
          >
            <KeyRound className="h-4 w-4" aria-hidden="true" />
            {lang === 'vi' ? 'Đăng nhập BCSE ID' : lang === 'ja' ? 'BCSE ID でログイン' : 'Sign in with BCSE ID'}
          </a>
        </div>

        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-6">
          {items.map(({ id, short, hint, svc }) => {
            const Icon = getIcon(svc!.icon);
            return (
              <li key={id}>
                <a
                  href={svc!.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full min-h-[88px] flex-col gap-2 rounded-xl border border-line/[0.08] bg-surface-2/50 p-3 sm:p-4 transition-colors hover:border-sky-400/40 hover:bg-surface-2/80"
                >
                  <span className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500/10 ring-1 ring-sky-500/25">
                      <Icon className="h-5 w-5 text-sky-400" aria-hidden="true" />
                    </span>
                    <ExternalLink className="h-4 w-4 text-ink-5 group-hover:text-sky-300" aria-hidden="true" />
                  </span>
                  <span className="text-base font-bold leading-tight text-ink">{short[lang]}</span>
                  <span className="text-sm leading-snug text-ink-4">{hint[lang]}</span>
                  <span className="sr-only">{lang === 'vi' ? '(mở tab mới)' : '(opens in new tab)'}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="mt-5 flex justify-center sm:justify-end">
          <Link
            href="/services"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 text-sm font-semibold text-sky-300 hover:bg-sky-400/10"
          >
            {lang === 'vi' ? `Tất cả ${total} dịch vụ` : lang === 'ja' ? `全 ${total} サービス` : `All ${total} services`}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
