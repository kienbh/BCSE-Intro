'use client';

import { useId, useState, type CSSProperties, type ReactNode } from 'react';

/**
 * Khối gập dùng chung cho sơ đồ 152/135 (cột học kỳ, cột định hướng chuyên ngành).
 * - Desktop (>740px): hiển thị đầy đủ như cũ (head gốc hiện, nút toggle bị ẩn hẳn → không lọt vào cây a11y).
 * - Mobile (≤740px): head gốc ẩn, thay bằng <button aria-expanded> có tóm tắt (số môn / TC);
 *   mặc định ĐÓNG để trang gọn. In/PDF luôn đầy đủ (CSS chỉ áp @media screen).
 * Nội dung luôn có trong HTML tĩnh. Không đổi dữ liệu khung — chỉ đổi cách trình bày.
 */
export default function TermAccordion({
  className = 'cf-term',
  style,
  head,
  label,
  summary,
  children,
}: {
  className?: string;
  style?: CSSProperties;
  head: ReactNode;
  label: string;
  summary: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={`${className} cf-acc${open ? ' is-open' : ''}`} style={style}>
      <div className="cf-acc-head">{head}</div>
      <button
        type="button"
        className="cf-acc-toggle"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="tt-text">
          <span className="tt-label">{label}</span>
          <span className="tt-sum">{summary}</span>
        </span>
        <span className="tt-chev" aria-hidden="true">▾</span>
      </button>
      <div className="cf-acc-body" id={id}>
        {children}
      </div>
    </div>
  );
}

/** CSS dùng chung, nối vào CSS của từng sơ đồ (scope .cflow / .cflow152). */
export const TERM_ACCORDION_CSS = `
:is(.cflow, .cflow152) .cf-acc-head { display: contents; }
:is(.cflow, .cflow152) .cf-term > .cf-acc-body { display: flex; flex-direction: column; gap: inherit; }
:is(.cflow, .cflow152) .cf-acc-toggle { display: none; }
@media screen and (max-width: 740px) {
  :is(.cflow, .cflow152) .cf-board { grid-template-columns: minmax(0, 1fr) !important; gap: 8px !important; }
  :is(.cflow, .cflow152) .cf-acc > .cf-acc-head { display: none; }
  :is(.cflow, .cflow152) .cf-acc-toggle {
    display: flex; align-items: center; justify-content: space-between; gap: 10px;
    width: 100%; min-height: 52px; padding: 8px 14px; text-align: left; cursor: pointer;
    background: var(--surface); color: var(--ink); border: 1px solid var(--line); border-radius: 10px;
    font: inherit;
  }
  :is(.cflow, .cflow152) .cf-acc-toggle .tt-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
  :is(.cflow, .cflow152) .cf-acc-toggle .tt-label { font-size: 15px; font-weight: 700; line-height: 1.25; }
  :is(.cflow, .cflow152) .cf-acc-toggle .tt-sum { font-size: 13px; color: var(--ink-soft); line-height: 1.3; font-variant-numeric: tabular-nums; }
  :is(.cflow, .cflow152) .cf-acc-toggle .tt-chev { flex: none; font-size: 20px; line-height: 1; color: var(--ink-soft); transition: transform .15s; }
  :is(.cflow, .cflow152) .cf-acc.is-open > .cf-acc-toggle { border-color: var(--accent, var(--line)); }
  :is(.cflow, .cflow152) .cf-acc.is-open > .cf-acc-toggle .tt-chev { transform: rotate(180deg); }
  :is(.cflow, .cflow152) .cf-acc:not(.is-open) > .cf-acc-body { display: none; }
  :is(.cflow, .cflow152) .cf-acc-toggle:focus-visible { outline: 2px solid #f59e0b; outline-offset: 2px; }
  /* Cột định hướng: nút mang màu định hướng (viền trên), thân mở ra ngay dưới */
  .cflow152 .cf-cat-col.cf-acc { padding: 0; border-top-width: 0; box-shadow: none; background: transparent; border: 0; }
  .cflow152 .cf-cat-col.cf-acc > .cf-acc-toggle { border-top: 4px solid var(--cat, var(--c-se)); }
  .cflow152 .cf-cat-col.cf-acc > .cf-acc-toggle .tt-label { color: var(--cat, var(--c-se)); }
  .cflow152 .cf-cat-col.cf-acc.is-open > .cf-acc-body { background: var(--surface); border: 1px solid var(--line); border-top: 0; border-radius: 0 0 10px 10px; padding-bottom: 12px; }
  .cflow152 .cf-cat-grid { gap: 8px; }
  /* Hộp tín chỉ M1–M5: 2 cột trên mobile (giữ chữ ≥12px), ô lẻ cuối trải hết hàng */
  .cflow152 .cf-cc-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .cflow152 .cf-cc-cell:last-child:nth-child(odd) { grid-column: 1 / -1; }
  .cflow152 .cf-cc-cell .cc-split { gap: 4px; }
  .cflow152 .cf-cc-cell .cc-pill { padding: 3px 2px; }
  .cflow152 .cf-cc-cell .cc-pill .pl { text-transform: none; letter-spacing: 0; white-space: nowrap; }
}
@media (prefers-reduced-motion: reduce) { :is(.cflow, .cflow152) .cf-acc-toggle .tt-chev { transition: none; } }
`;
