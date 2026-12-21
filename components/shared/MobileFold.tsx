'use client';

import { ReactNode, useState } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * Progressive disclosure cho MOBILE (quy tắc thầy: mobile ít chữ, KHÔNG thu nhỏ chữ).
 * - < sm (640px): chỉ hiện 1 hàng tiêu đề + 1 dòng tóm tắt; bấm để mở nội dung đầy đủ.
 * - ≥ sm: luôn hiện nội dung như cũ (hàng tiêu đề ẩn).
 * Nội dung luôn có trong HTML tĩnh (SEO/no-JS desktop không mất gì).
 */
export default function MobileFold({
  id,
  title,
  summary,
  children,
}: {
  id: string;
  title: string;
  summary: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const bodyId = `${id}-body`;
  return (
    <div id={id} className="mfold scroll-mt-20 border-b border-line/[0.06] sm:border-0">
      <h3 className="sm:hidden">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={bodyId}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full min-h-[64px] items-center justify-between gap-3 px-4 py-3 text-left"
        >
          <span className="min-w-0">
            <span className="block text-base font-semibold text-ink">{title}</span>
            <span className="block text-sm text-ink-4">{summary}</span>
          </span>
          <ChevronDown
            className={`h-5 w-5 flex-none text-ink-4 transition-transform ${open ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>
      </h3>
      <div id={bodyId} className={`mfold-body ${open ? 'block' : 'hidden sm:block'}`}>
        {children}
      </div>
    </div>
  );
}
