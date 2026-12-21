'use client';

import Link from 'next/link';
import SectionTitle from '@/components/shared/SectionTitle';
import { useLang } from '@/lib/i18n';

export default function Services3DHeader() {
  const { lang } = useLang();
  const title = lang === 'vi' ? 'Dải ngân hà dịch vụ' : lang === 'ja' ? 'サービスの銀河' : 'Service galaxy';
  const sub =
    lang === 'vi' ? 'Mỗi cổng là một mô hình 3D — kéo để xoay, chọn cụm, bấm để vào.'
    : lang === 'ja' ? '各ポートは3Dモデル — ドラッグで回転、グループ選択、クリックで入室。'
    : 'Each portal is a 3D model — drag to rotate, filter by group, click to enter.';

  return (
    <>
      {/* Chuyển chế độ xem: 2D ↔ 3D */}
      <div className="mb-6 flex justify-center">
        <div className="inline-flex rounded-xl border border-line/10 bg-surface/60 p-0.5 text-sm">
          <Link href="/services" className="rounded-lg px-5 py-1.5 font-semibold text-ink-4 transition hover:text-ink-2">
            2D
          </Link>
          <span className="rounded-lg bg-gradient-to-r from-teal-400 to-emerald-500 px-5 py-1.5 font-semibold text-slate-950">
            3D ✦
          </span>
        </div>
      </div>

      <SectionTitle title={title} subtitle={sub} className="!mb-8" />
    </>
  );
}
